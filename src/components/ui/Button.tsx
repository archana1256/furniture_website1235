import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "white";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const variants = {
    primary:
      "bg-primary text-white border-primary hover:bg-primary-dark",
    outline:
      "border-primary text-primary hover:bg-primary hover:text-white",
    white:
      "bg-white text-foreground border-white hover:bg-secondary",
  };

  const styles = `
    inline-flex items-center justify-center gap-2
    border px-7 py-3.5 text-sm font-medium
    tracking-wide transition-colors duration-300
    ${variants[variant]} ${className}
  `;

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={styles}
    >
      {children}
    </button>
  );
}