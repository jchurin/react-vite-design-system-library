import React from "react";
import { Slot as SlotPrimitive } from 'radix-ui'
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../utils/styles";

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const buttonVariants = cva(
    'inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 leading-normal',
    {
        variants: {
            variant: {
                default:
                    'bg-primary text-primary-foreground active:enabled:bg-primary-active hover:enabled:bg-primary-hover',
                secondary:
                    'bg-secondary text-secondary-foreground active:enabled:bg-secondary-active hover:enabled:bg-secondary-hover',
                destructive:
                    'bg-destructive text-destructive-foreground active:enabled:bg-destructive-active hover:enabled:bg-destructive-hover',
                outline:
                    'border border-border bg-outline text-outline-foreground active:enabled:bg-outline-active active:enabled:border-outline-active active:enabled:text-outline-active-foreground hover:enabled:bg-outline-hover',
                ghost: 'bg-transparent text-foreground active:enabled:bg-ghost-active active:enabled:border-ghost-active active:enabled:text-ghost-active-foreground hover:enabled:bg-ghost-hover',
                link: 'text-link-foreground underline-offset-4 underline active:enabled:text-link-active hover:enabled:text-link-hover',
                linkNoUnderline:
                    'text-link-foreground active:enabled:text-link-active hover:enabled:text-link-hover',
                control:
                    'bg-card hover:enabled:bg-secondary text-foreground transition-colors duration-200',
                volt: 'bg-emphasis text-emphasis-foreground active:enabled:bg-emphasis-foreground active:enabled:text-emphasis hover:enabled:bg-emphasis-foreground hover:enabled:text-emphasis',
            },
            size: {
                default: 'h-10 px-4 py-2',
                sm: 'h-9 px-3 py-2',
                lg: 'h-11 px-4 py-2',
                icon: 'min-w-10 max-w-10 h-10',
                control: 'h-10 w-9',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    }
)

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? SlotPrimitive.Slot : 'button'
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