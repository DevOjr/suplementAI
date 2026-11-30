import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wide transition-colors focus:outline-none",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-border bg-secondary text-secondary-foreground",
        outline: "border-border bg-white text-foreground",
        /* Destaque do custo por dose — âmbar suave, sem borda preta. */
        dose: "border-[#FFD90F] bg-[#FFD90F]/25 text-slate-950",
        warning: "border-[#FFD90F] bg-[#FFD90F]/25 text-slate-950",
        muted: "border-border bg-muted text-muted-foreground",
        /* Selos de curadoria — tons suaves com contraste WCAG AA+. */
        best: "border-[#F14E95]/40 bg-[#F14E95]/10 text-[#c02b6d]",
        sold: "border-[#FFD90F] bg-[#FFD90F]/25 text-slate-950",
        pure: "border-[#70D1FE] bg-[#70D1FE]/25 text-slate-900",
        energy: "border-[#2F64D6]/30 bg-[#2F64D6]/10 text-[#2F64D6]",
        fav: "border-transparent bg-slate-950 text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
