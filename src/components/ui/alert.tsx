
import type { ReactNode } from 'react'
import {
  CircleCheck,
  TriangleAlert,
  CircleX,
  Info,
} from 'lucide-react'

type AlertProps = {
  variant?: 'success' | 'warning' | 'danger' | 'info'
  title?: string
  children: ReactNode
}

const variants = {
  success: {
    icon: CircleCheck,
    styles: 'border-success/30 bg-success/10 text-success',
  },
  warning: {
    icon: TriangleAlert,
    styles: 'border-warning/30 bg-warning/10 text-warning',
  },
  danger: {
    icon: CircleX,
    styles: 'border-danger/30 bg-danger/10 text-danger',
  },
  info: {
    icon: Info,
    styles: 'border-info/30 bg-info/10 text-info',
  },
}

export function Alert({
  variant = 'info',
  title,
  children,
}: AlertProps) {
  const config = variants[variant]
  const Icon = config.icon

  return (
    <div
      role={variant === 'danger' ? 'alert' : 'status'}
      className={`
        flex items-start gap-3 rounded-lg
        border p-4 text-sm
        ${config.styles}
      `}
    >
      <Icon
        className="mt-0.5 h-5 w-5 shrink-0"
        aria-hidden="true"
      />

      <div>
        {title && (
          <p className="mb-1 font-semibold">{title}</p>
        )}

        <div>{children}</div>
      </div>
    </div>
  )
}
