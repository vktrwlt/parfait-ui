/** The last one is this page, so it has no `href`. */
import { Breadcrumbs } from "@parfait-ui/react";

export function ProjectPath() {
  return <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: "Harbor" }]} />;
}
