import Link from 'next/link'
import { getProducts, countProducts, countFeatured, countOutOfStock } from '@/lib/data/products'
import { countCategories } from '@/lib/data/categories'

export default async function AdminDashboard() {
  const [total, featured, outOfStock, categories, recentProducts] = await Promise.all([
    countProducts(),
    countFeatured(),
    countOutOfStock(),
    countCategories(),
    getProducts({ limit: 6 }),
  ])

  const stats = [
    { label: 'Total Products', value: total, color: '#C4813A',
      icon: <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>,
    },
    { label: 'Featured', value: featured, color: '#2D5016',
      icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    },
    { label: 'Out of Stock', value: outOfStock, color: '#dc2626',
      icon: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
    },
    { label: 'Categories', value: categories, color: '#8B6914',
      icon: <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>,
    },
  ]

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Welcome back — Shikor Bakor Admin</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-gray-900 rounded-2xl p-4 md:p-6 border border-gray-800">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-gray-400 text-xs mb-1 truncate">{s.label}</p>
                <p className="text-2xl md:text-3xl font-bold text-white">{s.value}</p>
              </div>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${s.color}20` }}>
                <svg className="w-4 h-4" fill="none" stroke={s.color} strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  {s.icon}
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-3 mb-8">
        <Link href="/admin/products/new"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80"
          style={{ backgroundColor: '#C4813A' }}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          New Product
        </Link>
        <Link href="/admin/categories/new"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-200 bg-gray-800 border border-gray-700 transition-colors hover:bg-gray-700">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          New Category
        </Link>
        <a href="/" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-400 bg-gray-900 border border-gray-800 transition-colors hover:text-gray-200">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          View Site
        </a>
      </div>

      {/* Recent products table */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-white">Recent Products</h2>
          <Link href="/admin/products" className="text-sm hover:underline" style={{ color: '#C4813A' }}>
            View all →
          </Link>
        </div>
        <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[480px]">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left px-4 py-3 text-gray-400 font-medium">Product</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-medium">Category</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-medium">Price</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-medium">Stock</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {recentProducts.map(p => (
                  <tr key={p.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium text-white truncate max-w-[160px]">{p.name.en}</p>
                      <p className="text-gray-500 text-xs">{p.name.bn}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-400 capitalize">{p.category}</td>
                    <td className="px-4 py-3 text-white font-medium">৳{p.price}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        p.stock_status === 'in_stock' ? 'bg-green-900/40 text-green-400' : 'bg-red-900/40 text-red-400'
                      }`}>
                        {p.stock_status === 'in_stock' ? 'In Stock' : 'Out'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link href={`/admin/products/${p.id}`} className="text-xs hover:underline" style={{ color: '#C4813A' }}>
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
                {recentProducts.length === 0 && (
                  <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-500">No products yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
