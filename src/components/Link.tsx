import NextLink from "next/link";
import type { ReactNode } from "react";

export function Link({
  to,
  children,
  className,
  active,
  onClick,
  scroll,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  active?: boolean;
  onClick?: () => void;
  scroll?: boolean;
}) {
  return (
    <NextLink
      href={to}
      className={className}
      onClick={onClick}
      scroll={scroll}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </NextLink>
  );
}
