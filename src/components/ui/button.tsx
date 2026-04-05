'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-r from-[#1a6cf6] to-[#1450c8] text-white shadow-glow hover:shadow-glow-lg hover:scale-[1.02] active:scale-[0.99]',
        secondary:
          'bg-[#182035] text-[#f0f4ff] border border-[#2a2a3e] hover:bg-[#2a2a3e] hover:border-[#1a6cf6]',
        outline:
          'border border-[#182035] bg-transparent text-[#f0f4ff] hover:bg-[#0e1422] hover:border-[#1a6cf6]',
        ghost:
          'text-[#8899bb] hover:text-[#f0f4ff] hover:bg-[#0e1422]',
        destructive:
          'bg-[#ef4444] text-white hover:bg-[#dc2626]',
        success:
          'bg-[#10b981] text-white hover:bg-[#059669]',
        link:
          'text-[#1a6cf6] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-6 py-2',
        sm: 'h-9 px-4 py-1.5 text-xs',
        lg: 'h-14 px-8 py-3 text-base',
        xl: 'h-16 px-10 py-4 text-lg',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
