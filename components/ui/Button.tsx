import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "solid";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const base = "inline-flex items-center justify-center font-medium cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none rounded-lg";
  const variants = {
    primary: "bg-primary text-white shadow-3d hover:bg-primary-dark hover:-translate-y-[1px]",
    solid: "bg-foreground text-background hover:bg-foreground/90 shadow-glass",
    outline: "bg-transparent border border-border text-foreground hover:bg-card-muted shadow-sm",
    ghost: "bg-transparent text-foreground hover:bg-card-muted shadow-none",
  };
  const sizes = {
    sm: "h-8 px-4 text-sm",
    md: "h-10 px-5 text-sm",
    lg: "h-12 px-6 text-base",
  };

  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}
