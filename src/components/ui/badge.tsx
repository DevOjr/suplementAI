import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border-2 border-black px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide shadow-[2px_2px_0_0_#000] focus:outline-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "bg-white text-foreground",
        dose: "bg-brand-sky text-black",
        warning: "bg-brand-yellow text-black",
        muted: "bg-muted text-muted-foreground",
        /* Selos de curadoria — cores da paleta com contraste WCAG AA+. */
        best: "bg-brand-pink text-black",
        sold: "bg-brand-yellow text-black",
        pure: "bg-brand-sky text-black",
        energy: "bg-brand-royal text-white",
        fav: "bg-black text-white",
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
