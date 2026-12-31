// What the types of the icons allow.
import { IconBell, IconCheck } from "@parfait-ui/icons";

export const right = [<IconBell key={1} size="sm" />, <IconCheck key={2} size="xl" aria-label="Done" />];
// @ts-expect-error A size is one of the names.
export const noNumber = <IconBell size={18} />;
