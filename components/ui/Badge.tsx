import clsx from 'clsx'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'blue' | 'light' | 'dark'
  className?: string
}

export default function Badge({ children, variant = 'blue', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase',
        {
          'bg-brand-100 text-brand-700': variant === 'blue',
          'bg-surface-100 text-surface-600': variant === 'light',
          'bg-white/10 text-white/90': variant === 'dark',
        },
        className
      )}
    >
      {children}
    </span>
  )
}
