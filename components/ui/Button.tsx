'use client'

import { forwardRef } from 'react'
import clsx from 'clsx'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  children: React.ReactNode
}

const base =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 active:scale-[0.98] shadow-lg shadow-brand-600/25 hover:shadow-brand-700/30',
  secondary:
    'bg-white text-brand-700 hover:bg-surface-50 active:scale-[0.98] border border-surface-200 shadow-sm hover:border-brand-200',
  ghost:
    'text-surface-600 hover:text-surface-900 hover:bg-surface-100 active:scale-[0.98]',
  outline:
    'border-2 border-white text-white hover:bg-white hover:text-brand-700 active:scale-[0.98]',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 px-4 text-sm',
  md: 'h-10 px-5 text-sm',
  lg: 'h-12 px-7 text-base',
  xl: 'h-14 px-9 text-lg',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, href, children, ...props }, ref) => {
    const cls = clsx(base, variants[variant], sizes[size], className)
    if (href) {
      return (
        <a href={href} className={cls}>
          {children}
        </a>
      )
    }
    return (
      <button
        ref={ref}
        className={cls}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
