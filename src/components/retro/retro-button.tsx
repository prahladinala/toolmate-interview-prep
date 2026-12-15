import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const retroButtonVariants = cva(
  "inline-flex items-center justify-center text-center whitespace-nowrap rounded-md text-sm font-bold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-2 border-border retro-shadow hover:-translate-y-0.5 hover:-translate-x-0.5 active:translate-y-1 active:translate-x-1 active:shadow-none active:retro-shadow-none [[data-ui-theme=minimal]_&]:rounded-full [[data-ui-theme=minimal]_&]:border [[data-ui-theme=minimal]_&]:font-semibold [[data-ui-theme=minimal]_&]:hover:translate-x-0 [[data-ui-theme=minimal]_&]:hover:translate-y-0 [[data-ui-theme=minimal]_&]:active:translate-x-0 [[data-ui-theme=minimal]_&]:active:translate-y-0 [[data-ui-theme=minimal]_&]:active:scale-[0.98] [[data-ui-theme=minimal]_&]:shadow-sm cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
        accent: "bg-accent text-accent-foreground hover:bg-accent/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "bg-background hover:bg-muted text-foreground",
        ghost: "border-transparent shadow-none hover:bg-muted hover:text-foreground [[data-ui-theme=minimal]_&]:shadow-none [[data-ui-theme=minimal]_&]:border-transparent", // Less retro if ghost
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3 [[data-ui-theme=minimal]_&]:rounded-full",
        lg: "h-11 rounded-md px-8 text-base [[data-ui-theme=minimal]_&]:rounded-full [[data-ui-theme=minimal]_&]:h-12",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface RetroButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof retroButtonVariants> {
  asChild?: boolean
}

const RetroButton = React.forwardRef<HTMLButtonElement, RetroButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(retroButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
RetroButton.displayName = "RetroButton"

export { RetroButton, retroButtonVariants }
