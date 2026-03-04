import React from "react";
import { Slot as SlotPrimitive } from 'radix-ui';
import { cn } from "../../../utils/styles";

const { Progress: ProgressPrimitive } = SlotPrimitive;

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive
    ref={ref}
    className={cn(
      "relative h-4 w-full overflow-hidden rounded-full bg-secondary",
      className
    )}
    {...props}
  >
    <SlotPrimitive.Indicator
      className="h-full w-full flex-1 bg-primary transition-all"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive>
));
Progress.displayName = ProgressPrimitive.displayName;

export { Progress };
