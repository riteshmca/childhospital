import { Button } from '@mantine/core'
import type { MouseEventHandler, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'light' | 'outline-light' | 'coral'

interface PrimaryButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  size?: 'md' | 'lg'
  href?: string
  external?: boolean
  type?: 'button' | 'submit'
  onClick?: MouseEventHandler<HTMLElement>
  leftSection?: ReactNode
  rightSection?: ReactNode
  fullWidth?: boolean
  loading?: boolean
  className?: string
  'aria-label'?: string
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border-0 bg-gradient-to-r from-brand-600 to-brand-800 text-white shadow-glow hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-12px_rgb(42_157_143_/_0.7)] active:translate-y-0',
  secondary:
    'border border-line bg-white text-navy shadow-soft hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-800',
  light: 'border-0 bg-white text-brand-800 shadow-soft hover:-translate-y-0.5 hover:bg-brand-50',
  'outline-light':
    'border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white/20',
  coral:
    'border-0 bg-coral text-white shadow-[0_12px_28px_-12px_rgb(255_155_133_/_0.9)] hover:-translate-y-0.5 hover:bg-[#f98a72]',
}

const sizeClasses = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[15px]',
}

export function PrimaryButton({
  children,
  variant = 'primary',
  size = 'lg',
  href,
  external = false,
  type = 'button',
  onClick,
  leftSection,
  rightSection,
  fullWidth,
  loading,
  className = '',
  'aria-label': ariaLabel,
}: PrimaryButtonProps) {
  const classes = `${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  if (href) {
    return (
      <Button
        component="a"
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        leftSection={leftSection}
        rightSection={rightSection}
        fullWidth={fullWidth}
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </Button>
    )
  }

  return (
    <Button
      type={type}
      onClick={onClick}
      leftSection={leftSection}
      rightSection={rightSection}
      fullWidth={fullWidth}
      loading={loading}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </Button>
  )
}
