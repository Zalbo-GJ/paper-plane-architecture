import Link from "next/link";
import { ReactNode } from "react";

export default function Button({
  href,
  children,
  variant = "dark",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light";
  className?: string;
}) {
  const hover =
    variant === "light" ? "hover:bg-white hover:text-ink" : "hover:bg-ink hover:text-white";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-[52px] items-center gap-[18px] border border-current px-[22px] text-[0.82rem] font-bold uppercase tracking-[0.12em] transition-[180ms] ease-in-out ${hover} ${className}`}
    >
      {children}
    </Link>
  );
}
