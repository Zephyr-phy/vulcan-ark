import Link from "next/link";
import { cn } from "./cn";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition";
  const styles = {
    primary:
      "bg-lake text-white hover:bg-lake-2 shadow-soft border border-lake/30",
    secondary:
      "bg-transparent text-ink border border-line hover:border-gold/50 hover:bg-gold/10",
    ghost: "bg-transparent text-ink hover:bg-ink/5",
  }[variant];

  return (
    <Link href={href} className={cn(base, styles, className)}>
      {children}
    </Link>
  );
}
