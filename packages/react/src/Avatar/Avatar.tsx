"use client";

import { avatar, avatarImage, centeredText, type AvatarVariants } from "@parfait-ui/styles";
import { useState, type Ref } from "react";
import { join, type TestId } from "../shared.js";
import { useShowsLetters } from "../shownLetters.js";

export interface AvatarProps extends TestId {
  ref?: Ref<HTMLSpanElement>;
  /** The person or team. Its first letters show when there is no picture. */
  name: string;
  /** The picture's address. If it doesn't load, the letters show. */
  src?: string;
  /** The same heights as `Button`. @default "md" */
  size?: AvatarVariants["size"];
  /** The name is written next to it, so screen readers skip the picture. */
  isDecorative?: boolean;
  /** For your own scripts. Not for restyling. */
  className?: string;
}

function initials(name: string) {
  const words = name.trim().split(/\s+/);
  const picked = words.length > 1 ? [words[0]!, words[words.length - 1]!] : [words[0]!];
  // Spread, so an emoji or a rare letter isn't cut in half.
  return picked
    .map((word) => [...word][0] ?? "")
    .join("")
    .toLocaleUpperCase();
}

/** A person or team, as a round picture or their initials. */
export function Avatar({ name, src, size, isDecorative, className, ref, "data-testid": testId }: AvatarProps) {
  const [failed, setFailed] = useState<string>();
  const letters = src && failed !== src ? undefined : initials(name);
  useShowsLetters(letters);
  return (
    <span
      ref={ref}
      data-slot="avatar"
      data-testid={testId}
      {...(isDecorative ? { "aria-hidden": true } : { role: "img", "aria-label": name })}
      className={join(avatar({ size }), className)}
    >
      {letters === undefined ? (
        <img src={src} alt="" className={avatarImage} onError={() => setFailed(src)} />
      ) : (
        <span className={centeredText}>{letters}</span>
      )}
    </span>
  );
}
