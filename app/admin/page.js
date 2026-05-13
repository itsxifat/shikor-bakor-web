import Link from 'next/link'
import connectDB from '@/lib/db/mongodb'
import Order from '@/lib/db/models/Order'
import { getProducts, countProducts, countFeatured, countOutOfStock } from '@/lib/data/products'
import { countCategories } from '@/lib/data/categories'
import QuickActionCard from '@/components/admin/QuickActionCard'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function StatCard({ label, value, sub, icon, accent, href }) {
  const card = (
    <div
      className="relative overflow-hidden rounded-2xl p-5 group transition-all duration-200 hover:-translate-y-0.5"
      style={{ backgroundColor: '#111113', border: `1px solid #27272a`, borderTop: `2px solid ${accent}` }}
    >
      {/* Glow blob */}
      <div className="absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl opacity-10 pointer-events-none" style={{ background: accent, transform: 'translate(30%,-30%)' }} />

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider mb-3" style={{ color: '#52525b' }}>{label}</p>
          <p className="text-3xl font-bold text-white tabular-nums">{value}</p>
          {sub && <p className="text-xs mt-1.5" style={{ color: '#52525b' }}>{sub}</p>}
        </div>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ backgroundColor: `${accent}18` }}
        >
          <svg className="w-5 h-5" fill="none" stroke={accent} strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            {icon}
          </svg>
        </div>
      </div>
    </div>
  )
  return href ? <Link href={href} className="block">{card}</Link> : card
}


export default async function AdminDashboard() {
  await connectDB()
  const [total, featured, outOfStock, categories, recentProducts, totalOrders, pendingOrders] = await Promise.all([
    countProducts(),
    countFeatured(),
    countOutOfStock(),
    countCategories(),
    getProducts({ limit: 6 }),
    Order.countDocuments(),
    Order.countDocuments({ status: 'pending' }),
  ])

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">

      {/* ── Welcome banner ── */}
      <div
        className="relative overflow-hidden rounded-2xl mb-8 px-6 py-7"
        style={{ background: 'linear-gradient(135deg, #1a2e0f 0%, #111113 60%, #0d0d10 100%)', border: '1px solid #27272a' }}
      >
        <div className="absolute inset-0 bg-grain opacity-[0.04] pointer-events-none" />
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full blur-3xl opacity-10 pointer-events-none" style={{ background: '#2D5016', transform: 'translate(-40%,-40%)' }} />
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10 pointer-events-none" style={{ background: '#C4813A', transform: 'translate(40%,-40%)' }} />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: '#C4813A' }}>শিকড় বাকড় · Admin Panel</p>
            <h1 className="text-2xl font-bold text-white">{getGreeting()} 👋</h1>
            <p className="text-sm mt-1" style={{ color: '#71717a' }}>{today}</p>
          </div>
          {pendingOrders > 0 && (
            <Link
              href="/admin/orders?status=pending"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 self-start sm:self-auto"
              style={{ backgroundColor: 'rgba(251,191,36,0.12)', color: '#d97706', border: '1px solid rgba(251,191,36,0.25)' }}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              {pendingOrders} pending order{pendingOrders > 1 ? 's' : ''}
            </Link>
          )}
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
        <StatCard
          label="Products"
          value={total}
          sub={`${featured} featured`}
          accent="#C4813A"
          href="/admin/products"
          icon={<><path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><polyline points="16 2 12 6 8 2"/></>}
        />
        <StatCard
          label="Categories"
          value={categories}
          accent="#2D5016"
          href="/admin/categories"
          icon={<><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></>}
        />
        <StatCard
          label="Total Orders"
          value={totalOrders}
          sub={pendingOrders > 0 ? `${pendingOrders} pending` : 'all clear'}
          accent="#3b82f6"
          href="/admin/orders"
          icon={<><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></>}
        />
        <StatCard
          label="Out of Stock"
          value={outOfStock}
          sub={outOfStock > 0 ? 'needs restocking' : 'all stocked'}
          accent={outOfStock > 0 ? '#dc2626' : '#16a34a'}
          href="/admin/products"
          icon={<><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>}
        />
        <StatCard
          label="Featured"
          value={featured}
          sub="on homepage"
          accent="#8b5cf6"
          icon={<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>}
        />
      </div>

      {/* ── Quick actions ── */}
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#52525b' }}>Quick Actions</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <QuickActionCard
            href="/admin/products/new"
            accent="#C4813A"
            label="New Product"
            desc="Add a product to the catalog"
            icon={<><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>}
          />
          <QuickActionCard
            href="/admin/categories/new"
            accent="#2D5016"
            label="New Category"
            desc="Create a product category"
            icon={<><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></>}
          />
          <QuickActionCard
            href="/admin/discounts/new"
            accent="#8b5cf6"
            label="New Discount"
            desc="Create a coupon or auto discount"
            icon={<><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></>}
          />
          <QuickActionCard
            href="/"
            accent="#71717a"
            label="View Live Site"
            desc="Open storefront in new tab"
            external
            icon={<><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></>}
          />
        </div>
      </div>

      {/* ── Recent products ── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-white">Recent Products</h2>
            <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>Last {recentProducts.length} added</p>
          </div>
          <Link
            href="/admin/products"
            className="text-xs font-semibold flex items-center gap-1 hover:opacity-80"
            style={{ color: '#C4813A' }}
          >
            View all
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
          </Link>
        </div>

        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[520px]">
              <thead>
                <tr style={{ borderBottom: '1px solid #1c1c1e' }}>
                  {['Product', 'Category', 'Price', 'Status', ''].map(h => (
                    <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#3f3f46' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentProducts.map((p, i) => {
                  const initials = (p.name.en || '').slice(0, 2).toUpperCase()
                  const hue = (p.name.en.charCodeAt(0) * 37) % 360
                  return (
                    <tr
                      key={p.id}
                      className="transition-colors hover:bg-[#18181b]"
                      style={{ borderBottom: i < recentProducts.length - 1 ? '1px solid #1c1c1e' : 'none' }}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0"
                            style={{ background: `hsl(${hue},45%,22%)`, color: `hsl(${hue},65%,65%)` }}
                          >
                            {initials}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-white truncate">{p.name.en}</p>
                            <p className="text-xs truncate" style={{ color: '#52525b' }}>{p.name.bn}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-xs px-2 py-1 rounded-lg capitalize" style={{ backgroundColor: '#1c1c1e', color: '#71717a', border: '1px solid #27272a' }}>
                          {p.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-white">৳{p.price}</td>
                      <td className="px-5 py-3.5">
                        <span
                          className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
                          style={{
                            backgroundColor: p.stock_status === 'in_stock' ? 'rgba(74,222,128,0.1)' : 'rgba(239,68,68,0.1)',
                            color: p.stock_status === 'in_stock' ? '#4ade80' : '#f87171',
                          }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.stock_status === 'in_stock' ? '#4ade80' : '#f87171' }} />
                          {p.stock_status === 'in_stock' ? 'In Stock' : 'Out'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Link
                          href={`/admin/products/${p.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-70"
                          style={{ color: '#C4813A' }}
                        >
                          Edit
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
                        </Link>
                      </td>
                    </tr>
                  )
                })}
                {recentProducts.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-12 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#1c1c1e' }}>
                          <svg className="w-5 h-5" fill="none" stroke="#3f3f46" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/></svg>
                        </div>
                        <p className="text-sm" style={{ color: '#3f3f46' }}>No products yet</p>
                        <Link href="/admin/products/new" className="text-xs font-semibold" style={{ color: '#C4813A' }}>Add your first product →</Link>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
