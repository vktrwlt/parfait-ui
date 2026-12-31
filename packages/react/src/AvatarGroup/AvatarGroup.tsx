"use client";

import { avatarGroup, avatarMore, centeredText, type AvatarGroupVariants } from "@parfait-ui/styles";
import type { Ref } from "react";
import { useLocale } from "react-aria-components";
import { Avatar } from "../Avatar/Avatar.js";
import { join, type TestId } from "../shared.js";

/** One person or team in an `AvatarGroup`. */
export interface AvatarItem {
  /** Read out by screen readers. Its first letters show when there is no picture. */
  name: string;
  /** The picture's address. If it doesn't load, the letters show. */
  src?: string;
}

export interface AvatarGroupProps extends TestId {
  ref?: Ref<HTMLDivElement>;
  /** Says who they are for screen readers, such as "Reviewers". */
  "aria-label": string;
  /** The people or teams, the most important first. */
  items: readonly AvatarItem[];
  /** The most faces to show. A bubble counts the rest, such as "+3", up to "99+". @default 4 */
  max?: number;
  /** How many there are in all, when `items` has only the first few. Then nobody has to load the rest to count them. */
  total?: number;
  /** The same heights as `Button`. @default "md" */
  size?: AvatarGroupVariants["size"];
  /** For your own scripts. Not for restyling. */
  className?: string;
}

/** The highest number in the bubble, so it stays about as wide as a face. */
const highest = 99;
/** More names than this take too long to listen to. */
const mostNames = 10;

/** Several people or teams in little room, as overlapping avatars. Past `max`, a bubble counts the rest. */
export function AvatarGroup({ items, max = 4, total = 0, size, className, ...props }: AvatarGroupProps) {
  const shown = items.slice(0, Math.max(0, max));
  const rest = items.slice(shown.length);
  const count = Math.max(total, items.length) - shown.length;
  const { locale } = useLocale();
  const names = count === rest.length && count <= mostNames ? `: ${rest.map(({ name }) => name).join(", ")}` : "";
  return (
    <div data-slot="avatar-group" role="group" {...props} className={join(avatarGroup({ size }), className)}>
      {shown.map(({ name, src }, i) => (
        <Avatar key={i} name={name} src={src} size={size} />
      ))}
      {count > 0 && (
        <span data-slot="avatar-more" role="img" aria-label={`+${count.toLocaleString(locale)}${names}`} className={avatarMore}>
          <span className={centeredText}>{count > highest ? `${highest}+` : `+${count}`}</span>
        </span>
      )}
    </div>
  );
}
