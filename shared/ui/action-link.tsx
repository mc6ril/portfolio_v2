import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/shared/ui/class-names";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
  className?: string;
  download?: boolean;
};

const variantClasses = {
  primary:
    "border-neutral-950 bg-neutral-950 text-white hover:bg-teal-900 hover:border-teal-900",
  secondary:
    "border-neutral-300 bg-white text-neutral-950 hover:border-teal-700 hover:text-teal-800",
  quiet:
    "border-transparent bg-transparent text-neutral-700 hover:text-teal-800 hover:bg-teal-50",
};

export const ActionLink = ({
  href,
  children,
  variant = "primary",
  className,
  download,
}: ActionLinkProps) => {
  const classes = cn(
    "inline-flex h-11 items-center justify-center rounded-md border px-4 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2",
    variantClasses[variant],
    className,
  );

  if (href.startsWith("/") && !download) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      download={download}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      target={href.startsWith("http") ? "_blank" : undefined}
    >
      {children}
    </a>
  );
};
