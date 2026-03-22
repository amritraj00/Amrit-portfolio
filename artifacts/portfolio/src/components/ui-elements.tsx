import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, HTMLMotionProps } from "framer-motion";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Button
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-xl font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:scale-95",
          {
            "bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5": variant === "default",
            "border-2 border-primary/20 hover:border-primary bg-transparent hover:bg-primary/5 text-foreground": variant === "outline",
            "hover:bg-accent hover:text-accent-foreground text-muted-foreground": variant === "ghost",
            "h-11 px-6 py-2": size === "default",
            "h-9 px-4 text-sm": size === "sm",
            "h-14 px-8 text-lg": size === "lg",
            "h-11 w-11": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

// Section Heading
interface SectionHeadingProps {
  label: string;
  title: string;
  className?: string;
}

export function SectionHeading({ label, title, className }: SectionHeadingProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className={cn("flex flex-col items-center text-center mb-16", className)}
    >
      <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4 inline-block tracking-wide">
        {label}
      </span>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
        {title}
      </h2>
      <div className="h-1.5 w-20 bg-gradient-to-r from-primary to-secondary rounded-full mt-6" />
    </motion.div>
  );
}

// Glass Card
export const GlassCard = React.forwardRef<HTMLDivElement, HTMLMotionProps<"div">>(
  ({ className, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn("glass-card p-6 md:p-8", className)}
        {...props}
      />
    );
  }
);
GlassCard.displayName = "GlassCard";

// Badge
export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20", className)}>
      {children}
    </span>
  );
}
