import { IconMoon, IconSun } from "@parfait-ui/icons";
import { Button, Card, CodeBlock, Grid, Heading, Link, List, Separator, Stack, Tabs, Text, Tooltip, useProvider } from "@parfait-ui/react";
import facts from "virtual:facts";
import { Ask } from "./Ask";
import { BuiltIn, type FlavorProps } from "./BuiltIn";
import { name } from "./brand";
import { Layer } from "./Layer";
import { Logo, Parfait, Slice, useIsDark } from "./Parfait";

const Name = () => (
  <Stack direction="row" gap="inline">
    <Logo />
    <Text weight="bold" size="bodyLarge">
      {name}
    </Text>
  </Stack>
);

function Header() {
  const { setTheme } = useProvider();
  const isDark = useIsDark();
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <Stack as="header" direction="row" justify="between" wrap>
      <Name />
      <Tooltip
        trigger={
          <Button appearance="secondary" aria-label={label} onPress={() => setTheme(isDark ? "light" : "dark")}>
            {isDark ? <IconSun /> : <IconMoon />}
          </Button>
        }
      >
        {label}
      </Tooltip>
    </Stack>
  );
}

const tiers: { layer: "component" | "purpose" | "raw"; title: string; count: number; text: string; file: string; code: string }[] = [
  {
    layer: "component",
    title: "Component",
    count: facts.tiers.component,
    text: "The top layer. What a brand may change on one component alone, such as how round a button is.",
    file: "component.tokens.json",
    code: facts.chain.component,
  },
  {
    layer: "purpose",
    title: "Purpose",
    count: facts.tiers.semantic,
    text: "The middle layer. Names that say what a value is for. Light and dark mode change only these.",
    file: "theme/light.tokens.json",
    code: facts.chain.purpose,
  },
  {
    layer: "raw",
    title: "Raw values",
    count: facts.tiers.primitive,
    text: "The bottom layer. The colors and steps themselves. A flavor swaps the colors, and the rest follows.",
    file: facts.brandFile,
    code: facts.chain.raw,
  },
];

const setup = `import "${facts.package}/styles.css";
import { Button, Provider }
  from "${facts.package}";

<Provider brand="${facts.defaultBrand}">
  <Button onPress={save}>Save</Button>
</Provider>`;

const CheckIcon = () => (
  <svg className="check" aria-hidden viewBox="0 0 20 20" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="10" cy="10" r="10" />
    <path d="M6 10.500l2.750 2.750L14 7.500" />
  </svg>
);

const features = [
  "AI native",
  "Multi-brand ready",
  "Density built in",
  "3-tier DTCG tokens",
  "Light and dark mode",
  "Accessible by default",
  "Written in TypeScript",
  "Zero-runtime CSS",
];

function Hero() {
  return (
    <div className="hero">
      <Stack gap="section">
        <Stack gap="display">
          <Heading level={1} size="displayLarge">
            A design system in three layers
          </Heading>
          <Text className="intro" size="bodyLarge">
            {facts.components} accessible React components, flavored with real vanilla-extract. Your AI agent can read the recipe too.
          </Text>
        </Stack>
        <Grid as="ul" aria-label="What it has" columns={{ base: 1, sm: 2 }} gap="choices" maxWidth="md">
          {features.map((feature) => (
            <Stack key={feature} as="li" direction="row" gap="inline" align="start">
              <CheckIcon />
              <Text weight="bold">{feature}</Text>
            </Stack>
          ))}
        </Grid>
      </Stack>
      <Parfait />
    </div>
  );
}

export function Page({ flavor, onFlavorChange }: FlavorProps) {
  return (
    <>
      <div className="layer cream top" id="top">
        <Stack center maxWidth="xl">
          <Header />
        </Stack>
      </div>
      <main>
        <div className="layer cream first">
          <Stack center maxWidth="xl">
            <Hero />
          </Stack>
        </div>

        <Layer
          id="layers"
          color="mint"
          above="cream"
          title="Every color has a reason"
          intro="A button never asks for a color. It asks for the main action, and the layers below know what that looks like today."
        >
          <Grid columns={{ base: 1, md: 3 }}>
            {tiers.map(({ layer, title, count, text }) => (
              <Card key={layer}>
                <Stack direction="row" justify="between">
                  <Slice layer={layer} />
                  <Text>
                    <Text as="span" size="headline" weight="bold">
                      {count}
                    </Text>{" "}
                    tokens
                  </Text>
                </Stack>
                <Stack gap="title">
                  <Heading level={3}>{title}</Heading>
                  <Text>{text}</Text>
                </Stack>
              </Card>
            ))}
          </Grid>
          <Grid columns={{ base: 1, lg: 2 }}>
            <Card>
              <Stack gap="title">
                <Heading level={3}>One button, all the way down</Heading>
                <Text>These lines come straight from the source. Follow the name down to its color.</Text>
              </Stack>
              <Tabs
                aria-label="One button, layer by layer"
                items={[
                  { value: "style", label: "Style", content: <CodeBlock title="button.css.ts" aria-label="button.css.ts" code={facts.chain.style} /> },
                  ...tiers.map(({ title, file, code }) => ({
                    value: file,
                    label: title,
                    content: <CodeBlock isWrapped title={file} aria-label={file} code={code} />,
                  })),
                ]}
              />
            </Card>
            <Card>
              <Stack gap="title">
                <Heading level={3}>All your app has to do</Heading>
                <Text>One stylesheet and one Provider. The CSS is made ahead of time, so there is no styling plugin to add.</Text>
              </Stack>
              <CodeBlock title="app.tsx" aria-label="app.tsx" code={setup} />
            </Card>
          </Grid>
        </Layer>

        <Layer
          id="agents"
          color="mango"
          above="mint"
          title="Agents read the recipe first"
          intro={`An agent can ask the system what to use before it writes anything, with ${facts.tools} lookup tools. These are the real answers, asked when this page was built.`}
        >
          <Ask />
          <Grid columns={{ base: 1, lg: 2 }}>
            <Card>
              <Stack gap="title">
                <Heading level={3}>Mistakes come with the fix</Heading>
                <Text>When an agent skips a component, the check says what to write instead.</Text>
              </Stack>
              <CodeBlock title="save.jsx" aria-label="save.jsx" code={facts.mistake} />
              <CodeBlock tone="danger" isWrapped title="What the check says" aria-label="What the check says" code={facts.messages.join("\n\n")} />
            </Card>
            <Card>
              <Stack gap="title">
                <Heading level={3}>One recipe for everyone</Heading>
                <Text>People and agents read the same words, so they can't drift apart.</Text>
              </Stack>
              <List
                items={[
                  "Each component has notes beside its code: when to use it, when not, and what to do instead.",
                  "The documentation, the files for agents and the lookup tools are all made from those notes.",
                  "The build stops when a note is missing.",
                  "Everything common is a prop, so an agent writes one component instead of placing five parts.",
                ]}
              />
              <CodeBlock isWrapped title="From Button.metadata.ts" aria-label="From Button.metadata.ts" code={facts.note} />
            </Card>
          </Grid>
        </Layer>

        <Layer
          id="built-in"
          color="fruit"
          above="mango"
          title="Brands, density and AI, baked in"
          intro="Nobody adds these later. The looks are settings, and the rules, reasons and foundations are written down, so an agent can use the system and add to it."
        >
          <BuiltIn flavor={flavor} onFlavorChange={onFlavorChange} />
        </Layer>

        <Layer
          id="start"
          color="cream"
          above="fruit"
          isCentered
          title="Have a taste"
          intro="It isn't on npm yet. In the project folder, this opens every component in Storybook."
        >
          <Stack center maxWidth="sm">
            <CodeBlock title="Terminal" aria-label="Terminal" code="pnpm storybook" />
          </Stack>
        </Layer>
      </main>
      <div className="layer cream foot">
        <Stack as="footer" center maxWidth="xl" gap="content">
          <Separator />
          <Stack direction="row" justify="between" wrap>
            <Name />
            <Link href="#top">Back to the top of the glass</Link>
          </Stack>
        </Stack>
      </div>
    </>
  );
}
