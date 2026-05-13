// Steadfast & Packzy fraud check — handles login, cookie caching, and fraud API calls

const PROVIDERS = {
  steadfast: {
    base: 'https://steadfast.com.bd',
    sessionCookie: 'steadfast_courier_session',
  },
  packzy: {
    base: 'https://merchant.packzy.com',
    sessionCookie: 'steadfast_courier_session',
  },
}

// Cookies are valid for 2h (Laravel default). Refresh after 90 min to be safe.
const COOKIE_TTL_MS = 90 * 60 * 1000

function parseCookies(setCookieHeaders = []) {
  const jar = {}
  for (const header of setCookieHeaders) {
    const [pair] = header.split(';')
    const eqIdx = pair.indexOf('=')
    if (eqIdx === -1) continue
    const name = pair.slice(0, eqIdx).trim()
    const value = pair.slice(eqIdx + 1).trim()
    jar[name] = value
  }
  return jar
}

function buildCookieHeader(jar) {
  return Object.entries(jar).map(([k, v]) => `${k}=${v}`).join('; ')
}

function extractCsrfToken(html) {
  const m = html.match(/name="_token"\s+value="([^"]+)"/) ||
            html.match(/value="([^"]+)"\s+name="_token"/)
  return m ? m[1] : null
}

function getSetCookies(res) {
  // Next.js/Node 18 fetch exposes getSetCookie()
  if (typeof res.headers.getSetCookie === 'function') return res.headers.getSetCookie()
  const raw = res.headers.get('set-cookie')
  return raw ? [raw] : []
}

async function loginToProvider(provider, email, password) {
  const cfg = PROVIDERS[provider]

  // 1. GET login page — obtain initial XSRF cookie + hidden _token
  const getRes = await fetch(`${cfg.base}/login`, {
    headers: {
      Accept: 'text/html,application/xhtml+xml',
      'User-Agent': 'Mozilla/5.0 (compatible; SB-Admin/1.0)',
    },
  })
  const html = await getRes.text()
  const csrfToken = extractCsrfToken(html)
  if (!csrfToken) throw new Error(`Could not extract CSRF token from ${provider} login page`)

  const initJar = parseCookies(getSetCookies(getRes))

  // 2. POST credentials
  const xsrfValue = initJar['XSRF-TOKEN'] ? decodeURIComponent(initJar['XSRF-TOKEN']) : ''
  const body = new URLSearchParams({ email, password, _token: csrfToken })

  const postRes = await fetch(`${cfg.base}/login`, {
    method: 'POST',
    redirect: 'manual',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Cookie: buildCookieHeader(initJar),
      'X-XSRF-TOKEN': xsrfValue,
      'X-Requested-With': 'XMLHttpRequest',
      Accept: 'application/json, text/html, */*',
      'User-Agent': 'Mozilla/5.0 (compatible; SB-Admin/1.0)',
      Referer: `${cfg.base}/login`,
      Origin: cfg.base,
    },
    body: body.toString(),
  })

  const loginJar = parseCookies(getSetCookies(postRes))
  const jar = { ...initJar, ...loginJar }

  if (!jar[cfg.sessionCookie]) {
    throw new Error(`Login failed for ${provider} — invalid credentials or account blocked`)
  }
  return jar
}

async function checkFraudWithCookies(provider, phone, jar) {
  const cfg = PROVIDERS[provider]
  const xsrfValue = jar['XSRF-TOKEN'] ? decodeURIComponent(jar['XSRF-TOKEN']) : ''

  const res = await fetch(`${cfg.base}/user/frauds/check/${phone}`, {
    headers: {
      Cookie: buildCookieHeader(jar),
      'X-XSRF-TOKEN': xsrfValue,
      'X-Requested-With': 'XMLHttpRequest',
      Accept: 'application/json, text/plain, */*',
      'User-Agent': 'Mozilla/5.0 (compatible; SB-Admin/1.0)',
      Referer: `${cfg.base}/user/frauds/check`,
    },
  })

  if (res.status === 401 || res.status === 419 || res.status === 302) {
    throw new Error('SESSION_EXPIRED')
  }
  if (!res.ok) throw new Error(`${provider} fraud API returned ${res.status}`)
  return res.json()
}

/**
 * Run fraud check for a phone number using all active accounts of a given provider.
 * Handles cookie refresh and updates the DB record in place.
 * Returns the first successful result (to avoid burning all accounts on one check).
 */
async function checkFraudForPhone(phone, accounts, FraudAccountModel) {
  const results = []

  for (const account of accounts) {
    let jar = {}
    try { jar = JSON.parse(account.cookies || '{}') } catch {}

    const stale = !account.cookiesUpdatedAt ||
      (Date.now() - new Date(account.cookiesUpdatedAt).getTime()) > COOKIE_TTL_MS

    if (stale || !jar[PROVIDERS[account.provider].sessionCookie]) {
      try {
        jar = await loginToProvider(account.provider, account.email, account.password)
        await FraudAccountModel.findByIdAndUpdate(account._id, {
          cookies: JSON.stringify(jar),
          cookiesUpdatedAt: new Date(),
        })
      } catch (err) {
        results.push({ provider: account.provider, label: account.label, error: err.message })
        continue
      }
    }

    try {
      const data = await checkFraudWithCookies(account.provider, phone, jar)
      results.push({ provider: account.provider, label: account.label, ...data })
    } catch (err) {
      if (err.message === 'SESSION_EXPIRED') {
        // Re-login once more
        try {
          jar = await loginToProvider(account.provider, account.email, account.password)
          await FraudAccountModel.findByIdAndUpdate(account._id, {
            cookies: JSON.stringify(jar),
            cookiesUpdatedAt: new Date(),
          })
          const data = await checkFraudWithCookies(account.provider, phone, jar)
          results.push({ provider: account.provider, label: account.label, ...data })
        } catch (retryErr) {
          results.push({ provider: account.provider, label: account.label, error: retryErr.message })
        }
      } else {
        results.push({ provider: account.provider, label: account.label, error: err.message })
      }
    }
  }

  return results
}

export { loginToProvider, checkFraudForPhone, PROVIDERS, COOKIE_TTL_MS }
