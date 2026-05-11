'use client'

export default function SectionTitle({
  label,
  title,
  subtitle,
  centered = true,
  light = false,
  className = '',
}) {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {label && (
        <span className={`inline-block text-xs font-semibold tracking-[0.25em] uppercase mb-3 px-3 py-1 rounded-full ${
          light
            ? 'text-amber-pale bg-white/10'
            : 'text-amber-herb bg-amber-pale/60'
        }`}>
          {label}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 ${
        light ? 'text-cream' : 'text-warmBrown'
      }`}
        style={{ lineHeight: '1.3' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg max-w-2xl ${centered ? 'mx-auto' : ''} ${
          light ? 'text-cream/80' : 'text-warmBrown/70'
        }`}
          style={{ lineHeight: '1.75' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
