import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface Button3DProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
}

export const Button3D = forwardRef<HTMLButtonElement, Button3DProps>(
  ({ className, variant = "primary", children, ...props }, ref) => {
    const baseStyles = "relative inline-flex items-center justify-center px-8 py-4 text-base font-bold uppercase tracking-wider transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(6,182,212,0.5)] border-2 border-transparent hover:border-primary/50",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 border-2 border-transparent",
      outline: "bg-transparent border-2 border-primary text-primary hover:bg-primary/10 shadow-[0_0_10px_rgba(6,182,212,0.2)]",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">
          {children}
        </span>
        {variant === "primary" && (
          <div className="absolute inset-0 -z-10 bg-primary/20 blur-xl opacity-0 hover:opacity-100 transition-opacity duration-500" />
        )}
      </motion.button>
    );
  }
);
Button3D.displayName = "Button3D";
