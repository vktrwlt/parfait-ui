/** The menu of the person who is signed in. The button's name says what it opens, and whose it is. */
import { Avatar, Button, Menu } from "@parfait-ui/react";

export function Account() {
  return (
    <Menu
      trigger={
        <Button appearance="ghost" aria-label="Your account, Sam Rivera">
          <Avatar name="Sam Rivera" size="sm" isDecorative />
        </Button>
      }
      items={[{ label: "Profile" }, { label: "Sign out" }]}
    />
  );
}
