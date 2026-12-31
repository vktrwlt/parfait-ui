import { Heading, Stack, Text } from "@parfait-ui/react";
import type { ReactNode } from "react";

type Color = "cream" | "mint" | "mango" | "fruit";

/** One layer of the page, with a wavy top like those in the glass. */
export function Layer({
  id,
  color,
  above,
  title,
  intro,
  isCentered,
  children,
}: {
  id: string;
  color: Color;
  above: Color;
  title: string;
  intro: string;
  isCentered?: boolean;
  children: ReactNode;
}) {
  const align = isCentered ? "center" : undefined;
  return (
    <>
      <svg className={`wave ${above}`} viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden>
        <path className={color} d="M0 24 Q150 -8 300 18 T600 18 T900 18 T1200 14 V40 H0 Z" />
      </svg>
      <section id={id} className={`layer ${color}`} aria-labelledby={`${id}-title`}>
        <Stack gap="section" center maxWidth="xl">
          <Stack gap="display" maxWidth="lg" center={isCentered}>
            <Heading level={2} size="display" align={align} id={`${id}-title`}>
              {title}
            </Heading>
            <Text className="intro" size="bodyLarge" align={align}>
              {intro}
            </Text>
          </Stack>
          {children}
        </Stack>
      </section>
    </>
  );
}
