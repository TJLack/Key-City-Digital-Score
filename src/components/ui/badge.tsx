import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[#1a6cf6]/20 text-[#1a6cf6] border border-[#1a6cf6]/30',
        secondary: 'bg-[#1450c8]/20 text-[#1450c8] border border-[#1450c8]/30',
        success: 'bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30',
        warning: 'bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/30',
        danger: 'bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/30',
        muted: 'bg-[#182035] text-[#8899bb] border border-[#2a2a3e]',
        outline: 'border border-[#182035] text-[#8899bb]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
