'use client'

import { useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

function VerifyEmailContent() {
  const params = useSearchParams()
  const router = useRouter()
  const token = params.get('token')

  useEffect(() => {
    if (token) {
      // Redirect to the API which does the actual verification
      router.replace(`/api/auth/verify-email?token=${token}`)
    } else {
      router.replace('/login?error=InvalidToken')
    }
  }, [token, router])

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FAF7F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: '40px', height: '40px', border: '3px solid rgba(196,129,58,0.3)', borderTopColor: '#C4813A', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px' }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <p style={{ color: '#2D5016', fontWeight: '600', fontSize: '16px', margin: 0 }}>ইমেইল যাচাই করা হচ্ছে...</p>
      </div>
    </div>
  )
}

export default function VerifyEmailPage() {
  return <Suspense><VerifyEmailContent /></Suspense>
}
