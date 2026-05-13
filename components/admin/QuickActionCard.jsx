'use client'

import Link from 'next/link'

export default function QuickActionCard({ href, icon, label, desc, accent, external }) {
  const inner = (
    <div
      className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 hover:-translate-y-0.5"
      style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}
      onMouseEnter={e => e.currentTarget.style.borderColor = accent}
      onMouseLeave={e => e.currentTarget.style.borderColor = '#27272a'}
    >
      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${accent}18` }}>
        <svg className="w-5 h-5" fill="none" stroke={accent} strokeWidth="2" viewBox="0 0 24 24">{icon}</svg>
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-white">{label}</p>
        <p className="text-xs mt-0.5 truncate" style={{ color: '#52525b' }}>{desc}</p>
      </div>
      <svg className="w-4 h-4 ml-auto flex-shrink-0" fill="none" stroke="#3f3f46" strokeWidth="2" viewBox="0 0 24 24">
        <polyline points="9 18 15 12 9 6"/>
      </svg>
    </div>
  )
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer">{inner}</a>
  return <Link href={href}>{inner}</Link>
}
