import { Link as RouterLink, LinkProps as RouterLinkProps } from "react-router-dom";
import { PropsWithChildren } from "react";

type NextLinkProps = PropsWithChildren<{
  href: RouterLinkProps["to"];
  className?: string;
  ariaLabel?: string;
}> & Omit<RouterLinkProps, "to">;

export default function Link({ href, children, className, ariaLabel, ...rest }: NextLinkProps) {
  return (
    <RouterLink to={href} className={className} aria-label={ariaLabel} {...rest}>
      {children}
    </RouterLink>
  );
}
