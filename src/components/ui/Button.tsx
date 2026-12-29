import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'ghost' | 'soft'
type Size = 'sm' | 'md' | 'lg'

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[15px] py-3.5',
}

interface BaseProps {
  variant?: Variant
  size?: Size
  className?: string
  children: React.ReactNode
}

const variantClass = (variant: Variant) =>
  variant === 'primary' ? 'btn-primary' : variant === 'soft' ? 'btn-ghost bg-brand/10 border-transparent' : 'btn-ghost'

export const Button = forwardRef<HTMLButtonElement, BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ variant = 'primary', size = 'md', className, children, ...rest }, ref) => {
    const reduce = useReducedMotion()
    return (
      <motion.button
        ref={ref}
        whileTap={reduce ? undefined : { scale: 0.97 }}
        className={cn(variantClass(variant), sizes[size], 'disabled:cursor-not-allowed disabled:opacity-50', className)}
        {...(rest as React.ComponentProps<typeof motion.button>)}
      >
        {children}
      </motion.button>
    )
  },
)
Button.displayName = 'Button'

export function ButtonLink({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  external,
  ...rest
}: BaseProps & { to?: string; href?: string; external?: boolean } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const cls = cn(variantClass(variant), sizes[size], className)
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={cls} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} {...rest}>
      {children}
    </a>
  )
}
