
import type { ComponentProps } from 'react'

type CardProps = ComponentProps<'div'>

export function Card({
  children,
  className = '',
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={`
        rounded-2xl border border-border
        bg-surface p-5 text-foreground shadow-sm
        ${className}
      `}
    >
      {children}
    </div>
  )
}
