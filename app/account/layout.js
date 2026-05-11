import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { redirect } from 'next/navigation'
import AccountNav from '@/components/account/AccountNav'

export const metadata = { title: 'অ্যাকাউন্ট — শিকড় বাকড়' }

export default async function AccountLayout({ children }) {
  const session = await getServerSession(authOptions)
  if (!session?.user) redirect('/login')

  const initial = session.user.name?.[0]?.toUpperCase() || 'U'

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F0E8' }}>

      {/* Header banner */}
      <div
        className="relative overflow-hidden"
        style={{
          paddingTop: '80px',
          background: 'linear-gradient(135deg, #2D5016 0%, #3d6b1e 55%, #4a7a25 100%)',
        }}
      >
        {/* Decorative circles — hidden on small screens to keep it clean */}
        <div className="hidden sm:block absolute top-12 right-[8%] w-48 h-48 rounded-full pointer-events-none" style={{ backgroundColor: 'rgba(196,129,58,0.07)' }} />
        <div className="hidden sm:block absolute top-8 right-[18%] w-24 h-24 rounded-full pointer-events-none" style={{ backgroundColor: 'rgba(250,247,240,0.04)' }} />
        <div className="hidden sm:block absolute -bottom-5 left-[5%] w-40 h-40 rounded-full pointer-events-none" style={{ backgroundColor: 'rgba(250,247,240,0.03)' }} />

        <div className="max-w-[1100px] mx-auto px-4 sm:px-5 flex items-center gap-4 pb-12 pt-6">
          {/* Avatar */}
          {session.user.image ? (
            <img
              src={session.user.image}
              alt={session.user.name}
              className="w-14 h-14 rounded-full object-cover flex-shrink-0"
              style={{ border: '3px solid rgba(250,247,240,0.2)' }}
            />
          ) : (
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, #C4813A, #d4924b)',
                color: '#FAF7F0',
                border: '3px solid rgba(250,247,240,0.15)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              }}
            >
              {initial}
            </div>
          )}

          <div className="flex-1 min-w-0">
            <h1 className="m-0 font-bold leading-tight truncate" style={{ color: '#FAF7F0', fontSize: 'clamp(17px,3vw,21px)' }}>
              {session.user.name}
            </h1>
            <p className="mt-1 text-sm truncate" style={{ color: 'rgba(250,247,240,0.55)' }}>
              {session.user.email}
            </p>
          </div>

          {session.user.role === 'admin' && (
            <span
              className="flex-shrink-0 text-xs font-semibold px-3 py-1 rounded-full"
              style={{ backgroundColor: 'rgba(196,129,58,0.2)', color: '#f5d08a', border: '1px solid rgba(196,129,58,0.3)' }}
            >
              Admin
            </span>
          )}
        </div>
      </div>

      {/* Main content — overlaps the banner */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-5 pb-20 relative z-[1]" style={{ marginTop: '-28px' }}>
        <div className="flex flex-col md:flex-row gap-5 items-start">

          {/* Sidebar */}
          <aside className="w-full md:w-[220px] md:flex-shrink-0 md:sticky md:top-[88px]">
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                backgroundColor: '#fff',
                boxShadow: '0 4px 24px rgba(44,35,22,0.09)',
                border: '1px solid rgba(44,35,22,0.06)',
              }}
            >
              <AccountNav />
            </div>
          </aside>

          {/* Page content */}
          <main className="flex-1 min-w-0 w-full">
            {children}
          </main>

        </div>
      </div>
    </div>
  )
}
