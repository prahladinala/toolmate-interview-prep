import * as React from "react"
import { cn } from "@/lib/utils"

const RetroCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border-2 border-border bg-card text-card-foreground retro-shadow [[data-ui-theme=minimal]_&]:rounded-2xl [[data-ui-theme=minimal]_&]:border [[data-ui-theme=minimal]_&]:hover:border-primary/40 [[data-ui-theme=minimal]_&]:transition-colors",
      className
    )}
    {...props}
  />
))
RetroCard.displayName = "RetroCard"

const RetroCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
RetroCardHeader.displayName = "RetroCardHeader"

const RetroCardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-bold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
RetroCardTitle.displayName = "RetroCardTitle"

const RetroCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground font-medium", className)}
    {...props}
  />
))
RetroCardDescription.displayName = "RetroCardDescription"

const RetroCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
RetroCardContent.displayName = "RetroCardContent"

const RetroCardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
RetroCardFooter.displayName = "RetroCardFooter"

export {
  RetroCard,
  RetroCardHeader,
  RetroCardFooter,
  RetroCardTitle,
  RetroCardDescription,
  RetroCardContent,
}
