import React from 'react'
import { cn } from '@/lib/utils'
import { VariantProps, cva } from "class-variance-authority"

const buttonVariants = cva(
  "relative group border text-foreground rounded-full inline-flex items-center justify-center font-['Inter',sans-serif] text-[0.75rem] tracking-[2px] uppercase font-medium",
  {
    variants: {
      variant: {
        default: "bg-blue-500/5 hover:bg-blue-500/0 border-blue-500/20",
        solid: "bg-blue-500 hover:bg-blue-600 text-white border-transparent hover:border-foreground/50 transition-all duration-200",
        ghost: "border-white/10 bg-transparent hover:border-white/25 hover:bg-white/5",
      },
      size: {
        default: "px-8 py-3",
        sm: "px-5 py-2",
        lg: "px-12 py-4",
      },
    },
    defaultVariants: {
      variant: "ghost",
      size: "default",
    },
  }
)

interface NeonButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  neon?: boolean
  href?: string
}

const NeonButton = React.forwardRef<HTMLButtonElement, NeonButtonProps>(
  ({ className, neon = true, size, variant, children, href, ...props }, ref) => {
    const inner = (
      <>
        <span className={cn(
          "absolute h-px opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out inset-x-0 inset-y-0 bg-gradient-to-r w-3/4 mx-auto from-transparent via-blue-500 to-transparent hidden",
          neon && "block"
        )} />
        {children}
        <span className={cn(
          "absolute group-hover:opacity-30 transition-all duration-500 ease-in-out inset-x-0 h-px -bottom-px bg-gradient-to-r w-3/4 mx-auto from-transparent via-blue-500 to-transparent hidden",
          neon && "block"
        )} />
      </>
    )

    if (href) {
      return (
        <a
          href={href}
          className={cn(buttonVariants({ variant, size }), "no-underline text-white", className)}
        >
          {inner}
        </a>
      )
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size }), "text-white", className)}
        ref={ref}
        {...props}
      >
        {inner}
      </button>
    )
  }
)

NeonButton.displayName = 'NeonButton'

export { NeonButton, buttonVariants }
