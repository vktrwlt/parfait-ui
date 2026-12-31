// No "use client" here: a server component can only read `Breadcrumbs.Item` if this file runs there too.
import { BreadcrumbsItem, BreadcrumbsRoot } from "./BreadcrumbsParts.js";

export const Breadcrumbs = Object.assign(BreadcrumbsRoot, { Item: BreadcrumbsItem });
