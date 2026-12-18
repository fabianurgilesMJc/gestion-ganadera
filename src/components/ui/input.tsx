
'use client'

import { useId } from 'react'
import type { ComponentProps } from 'react'

type InputProps = ComponentProps<'input'> & {
  label?: string
  error?: string
  helperText?: string
}

export function Input({
  label,
  error,
  helperText,
  id,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  const descriptionId = error
    ? `${inputId}-error`
    : helperText
      ? `${inputId}-helper`
      : undefined

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-foreground"
        >
          {label}

          {props.required && (
            <span className="ml-1 text-danger">*</span>
          )}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={descriptionId}
        className={`
          min-h-11 w-full rounded-lg border
          bg-surface px-3 py-2.5 text-sm
          text-foreground placeholder:text-muted
          disabled:opacity-50
          ${error ? 'border-danger' : 'border-border'}
          ${className}
        `}
      />

      {error ? (
        <p
          id={`${inputId}-error`}
          className="text-sm text-danger"
          role="alert"
        >
          {error}
        </p>
      ) : helperText ? (
        <p
          id={`${inputId}-helper`}
          className="text-xs text-muted"
        >
          {helperText}
        </p>
      ) : null}
    </div>
  )
}
