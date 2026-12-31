/** An app with its pages down the side, and a menu for who is signed in. */
import { IconHouse, IconMail, IconSettings, IconUsers } from "@parfait-ui/icons";
import { Avatar, Badge, Button, Menu, Sidebar, Text } from "@parfait-ui/react";

export function AppLayout(props: { defaultOpen?: boolean; onOpenChange?: (isOpen: boolean) => void; onSignOut?: () => void }) {
  return (
    <Sidebar
      aria-label="Main"
      defaultOpen={props.defaultOpen}
      onOpenChange={props.onOpenChange}
      items={[
        { label: "Home", href: "/", icon: <IconHouse />, isCurrent: true },
        { label: "Inbox", href: "/inbox", icon: <IconMail />, end: <Badge>4</Badge> },
        {
          title: "Team",
          items: [
            { label: "People", href: "/people", icon: <IconUsers /> },
            { label: "Settings", href: "/settings", icon: <IconSettings /> },
          ],
        },
      ]}
      header="Harbor"
      footer={
        <Menu
          trigger={
            <Button appearance="ghost">
              <Avatar name="Ana Silva" size="sm" isDecorative /> Ana Silva
            </Button>
          }
          items={[
            { label: "Profile", href: "/profile" },
            { label: "Sign out", onAction: props.onSignOut },
          ]}
        />
      }
      title="Home"
    >
      <Text>What changed since yesterday.</Text>
    </Sidebar>
  );
}
