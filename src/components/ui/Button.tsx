import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center gap-2 rounded-full font-semibold cursor-pointer border-2 border-transparent transition-all duration-300 whitespace-nowrap select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary-light)] to-[var(--color-primary)] bg-[length:200%_auto] text-white shadow-[0_4px_16px_rgba(139,26,26,0.25)] hover:bg-right hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(139,26,26,0.35)] active:translate-y-0 active:shadow-[0_2px_8px_rgba(139,26,26,0.2)]',
        ghost:
          'bg-transparent text-[var(--color-text)] border-black/10 hover:bg-[var(--color-cream)] hover:border-[var(--color-primary)]/20 hover:text-[var(--color-primary)]',
        white:
          'bg-white text-[var(--color-primary)] border-white shadow-lg hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0',
        outline:
          'bg-transparent text-[var(--color-primary)] border-[var(--color-primary)]/30 hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] hover:-translate-y-0.5 hover:shadow-lg',
        outlineWhite:
          'bg-transparent text-white border-white/40 hover:bg-white/15 hover:border-white/80',
        soft:
          'bg-[var(--color-primary)]/[0.06] text-[var(--color-primary)] border-[var(--color-primary)]/[0.08] hover:bg-[var(--color-primary)]/[0.12] hover:border-[var(--color-primary)]/20',
      },
      size: {
        sm: 'px-5 py-2 text-sm',
        default: 'px-7 py-3 text-[0.95rem]',
        lg: 'px-9 py-3.5 text-base',
      },
      block: {
        true: 'w-full justify-center',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
)

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string
}

export function Button({ className, variant, size, block, href, children, ...props }: ButtonProps) {
  if (href) {
    return (
      <a href={href} className={cn(buttonVariants({ variant, size, block }), className)}>
        {children}
      </a>
    )
  }
  return (
    <button className={cn(buttonVariants({ variant, size, block }), className)} {...props}>
      {children}
    </button>
  )
}

export { buttonVariants }
