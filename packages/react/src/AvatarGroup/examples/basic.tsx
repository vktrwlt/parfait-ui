/** Who works on something. The first four show, and the bubble counts the rest. */
import { AvatarGroup } from "@parfait-ui/react";

export function Members({ people }: { people: { name: string; src?: string }[] }) {
  return <AvatarGroup aria-label="Members" items={people} max={4} />;
}
