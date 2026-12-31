"use client";

import { breadcrumb, breadcrumbLink, breadcrumbs } from "@parfait-ui/styles";
import type { ReactNode } from "react";
import { Breadcrumb, Breadcrumbs as AriaBreadcrumbs, Link } from "react-aria-components";
import { withClass } from "../withClass.js";
import type { TestId } from "../shared.js";

/** One page. */
export interface BreadcrumbLink {
  /** The page's name. */
  label: ReactNode;
  /** Leave it out on the last one. */
  href?: string;
}

export interface BreadcrumbsProps extends TestId {
  /** The pages, from the top down. The last is the page itself. */
  items?: BreadcrumbLink[];
  /** The parts of `Breadcrumbs`, placed by hand. Only for what `items` can't do. */
  children?: ReactNode;
  /** @default "Breadcrumbs" */
  "aria-label"?: string;
  className?: string;
}

/** Where this page sits, as links to the pages above it. */
export function BreadcrumbsRoot({ items, children, "aria-label": label = "Breadcrumbs", className, "data-testid": testId }: BreadcrumbsProps) {
  return (
    <nav data-slot="breadcrumbs" data-testid={testId} aria-label={label} className={className}>
      <AriaBreadcrumbs className={breadcrumbs}>
        {children ??
          items?.map(({ label: name, href }, i) => (
            <BreadcrumbsItem key={href ?? i} href={href}>
              {name}
            </BreadcrumbsItem>
          ))}
      </AriaBreadcrumbs>
    </nav>
  );
}

export interface BreadcrumbsItemProps extends TestId {
  /** Leave it out on the last one. */
  href?: string;
  children: ReactNode;
  className?: string;
}

/** One page. */
export function BreadcrumbsItem({ href, children, className, "data-testid": testId }: BreadcrumbsItemProps) {
  return (
    <Breadcrumb data-slot="breadcrumbs-item" data-testid={testId} className={withClass(breadcrumb, className)}>
      <Link href={href} className={breadcrumbLink}>
        {children}
      </Link>
    </Breadcrumb>
  );
}
