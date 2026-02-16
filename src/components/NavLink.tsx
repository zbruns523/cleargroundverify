// src/components/NavLink.tsx
import Link, { type LinkProps } from "next/link";
import * as React from "react";

type Props = LinkProps & {
  className?: string;
  children: React.ReactNode;
};

export default function NavLink({ href, className, children, ...rest }: Props) {
  return (
    <Link
      href={href}
      {...rest}
      className={[
        "text-zinc-700 transition hover:text-brand-600",
        "focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2",
        "rounded-lg px-2 py-1",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Link>
  );
}
