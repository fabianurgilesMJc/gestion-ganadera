
import type { ComponentProps } from 'react'
import { LoaderCircle } from 'lucide-react'

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const variants = {
  primary:
    'bg-primary text-primary-foreground hover:bg-primary-hover',

  secondary:
    'border border-border bg-surface text-foreground hover:bg-background',

  danger:
    'bg-red-700 text-white hover:bg-red-800',
}

const sizes = {
  sm: 'min-h-9 px-3 py-2 text-sm',
  md: 'min-h-11 px-4 py-2.5 text-sm',
  lg: 'min-h-12 px-6 py-3 text-base',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-lg font-medium transition-colors
        disabled:opacity-50
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {loading && (
        <LoaderCircle
          className="h-4 w-4 animate-spin"
          aria-hidden="true"
        />
      )}

      {children}
    </button>
  )
}
