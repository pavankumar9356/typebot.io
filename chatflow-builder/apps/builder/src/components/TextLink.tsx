import React from "react";
import Link from "next/link";

type TextLinkProps = {
  className?: string;
  href: string;
  shallow?: boolean;
  replace?: boolean;
  scroll?: boolean;
  prefetch?: boolean;
  isExternal?: boolean;
  children?: React.ReactNode;
};

export const TextLink = ({
  className,
  children,
  href,
  shallow,
  replace,
  scroll,
  prefetch,
  isExternal,
}: TextLinkProps): React.ReactElement => (
  <Link
    href={href}
    shallow={shallow}
    replace={replace}
    scroll={scroll}
    prefetch={prefetch}
    target={isExternal ? "_blank" : undefined}
    className={className}
  >
    {children}
  </Link>
);
