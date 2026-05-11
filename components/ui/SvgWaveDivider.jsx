export default function SvgWaveDivider({ color = '#FAF7F0', flip = false, className = '' }) {
  return (
    <div className={`w-full overflow-hidden leading-none pointer-events-none ${flip ? 'rotate-180' : ''} ${className}`}>
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="w-full h-16 md:h-20 lg:h-24 block"
        aria-hidden="true"
      >
        <path
          d="M0,45 C160,90 320,5 480,38 C640,72 800,8 960,42 C1120,76 1280,18 1440,50 L1440,90 L0,90 Z"
          fill={color}
        />
      </svg>
    </div>
  )
}
