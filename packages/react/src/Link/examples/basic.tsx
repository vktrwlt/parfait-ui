/** Inside a sentence, and to another site. */
import { Link, Text } from "@parfait-ui/react";

export function Terms() {
  return (
    <Text>
      By joining you accept the <Link href="/terms">terms</Link>. Questions? Read the{" "}
      <Link href="https://example.com/help" target="_blank">
        help pages (new tab)
      </Link>
      .
    </Text>
  );
}
