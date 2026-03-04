import React from "react";
import { Slot as SlotPrimitive } from 'radix-ui';
import { cn } from "../../../utils/styles";

const { Checkbox: CheckboxPrimitive } = SlotPrimitive;

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive
    ref={ref}
    className={cn(
      "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
      className
    )}
    {...props}
  >
    <SlotPrimitive.Indicator className={cn("flex items-center justify-center text-current")}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </SlotPrimitive.Indicator>
  </CheckboxPrimitive>
));
Checkbox.displayName = CheckboxPrimitive.displayName;

export { Checkbox };
