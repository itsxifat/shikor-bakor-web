'use client'

import Link from 'next/link'

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  const base = 'inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-terracotta text-cream hover:bg-terracotta-dark active:scale-95 focus-visible:ring-terracotta shadow-md hover:shadow-lg',
    secondary: 'bg-transparent border-2 border-cream text-cream hover:bg-cream hover:text-forest active:scale-95 focus-visible:ring-cream',
    outline: 'bg-transparent border-2 border-forest text-forest hover:bg-forest hover:text-cream active:scale-95 focus-visible:ring-forest',
    ghost: 'bg-transparent text-forest hover:text-terracotta underline-offset-4 hover:underline active:scale-95',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-full',
    md: 'px-6 py-3 text-base rounded-full',
    lg: 'px-8 py-4 text-lg rounded-full',
  }

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  )
}
