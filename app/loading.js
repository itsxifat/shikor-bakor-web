export default function Loading() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-12 h-12">
          <svg viewBox="0 0 48 48" fill="none" className="w-full h-full animate-spin-slow" aria-hidden="true">
            <path d="M24 4 C24 4 22 16 20 22 C18 28 16 32 18 36 C20 40 24 42 24 42" stroke="#2D5016" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M20 22 C14 20 8 18 4 14" stroke="#2D5016" strokeWidth="2" strokeLinecap="round"/>
            <path d="M20 28 C26 26 32 24 36 20" stroke="#2D5016" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="24" cy="4" r="3.5" fill="#C4813A"/>
          </svg>
        </div>
        <span className="text-xs text-warmBrown/50 tracking-widest uppercase">শিকড় বাকড়</span>
      </div>
    </div>
  )
}
