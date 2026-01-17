import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
    {
        variants: {
            variant: {
                default: "border-transparent bg-gold text-black hover:bg-gold/80",
                secondary: "border-transparent bg-white/10 text-white hover:bg-white/20",
                destructive: "border-transparent bg-signal-red-light text-signal-red-DEFAULT",
                outline: "text-white border-white/20 bg-white/5",
                success: "border-transparent bg-signal-green-light text-signal-green-DEFAULT border border-signal-green-DEFAULT/20",
                warning: "border-transparent bg-signal-blue-light text-signal-blue-DEFAULT border border-signal-blue-DEFAULT/20",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
);

export interface BadgeProps
    extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> { }

function Badge({ className, variant, ...props }: BadgeProps) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    );
}

export { Badge, badgeVariants };
