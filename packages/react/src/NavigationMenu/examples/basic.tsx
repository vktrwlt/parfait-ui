/** The top of a site: two links, and a menu of more. */
import { NavigationMenu } from "@parfait-ui/react";

export function SiteNavigation() {
  return (
    <NavigationMenu
      aria-label="Main"
      items={[
        { label: "Home", href: "/", isCurrent: true },
        {
          label: "Product",
          items: [
            { label: "Planning", href: "/plan", description: "Dates and people in one place" },
            { label: "Files", href: "/files", description: "Every version, easy to find" },
            { label: "Reports", href: "/reports", description: "See what is late, and why" },
          ],
        },
        { label: "Prices", href: "/prices" },
      ]}
    />
  );
}
