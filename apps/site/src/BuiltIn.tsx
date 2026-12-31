import { Button, Card, CodeBlock, Grid, Heading, Provider, Select, Stack, Switch, Text, toast, ToggleGroup, type Brand, type Density } from "@parfait-ui/react";
import { useState } from "react";
import facts from "virtual:facts";
import { flavors } from "./brand";

const densities: { value: Density; label: string }[] = [
  { value: "compact", label: "Compact" },
  { value: "normal", label: "Normal" },
  { value: "comfortable", label: "Comfortable" },
];
const roles = [
  { value: "edit", label: "Can edit" },
  { value: "view", label: "Can view" },
];

export interface FlavorProps {
  flavor: Brand;
  onFlavorChange: (flavor: Brand) => void;
}

/** The same card in every brand, at the density people pick. */
function Brands({ flavor, onFlavorChange }: FlavorProps) {
  const [density, setDensity] = useState<Density>("normal");
  return (
    <Stack>
      <Card>
        <Stack gap="title">
          <Heading level={3}>
            One card, {flavors.length} brands, {densities.length} densities
          </Heading>
          <Text>
            The code of these cards is the same. Only the Provider around them differs. With light and dark mode, that makes{" "}
            {flavors.length * densities.length * 2} looks.
          </Text>
        </Stack>
        <Stack direction="row" gap="content" wrap>
          <Stack gap="title" style={{ maxWidth: "100%" }}>
            <Text size="label" weight="bold">
              Flavor, for the whole page
            </Text>
            <ToggleGroup
              aria-label="Flavor"
              size="sm"
              isRequired
              value={[flavor]}
              onChange={([next]) => next && onFlavorChange(flavors.find((f) => f.value === next)!.value)}
              options={flavors.map(({ value, label, emoji }) => ({
                value,
                label,
                icon: (
                  <span aria-hidden className="emoji">
                    {emoji}
                  </span>
                ),
              }))}
            />
          </Stack>
          <Stack gap="title" style={{ maxWidth: "100%" }}>
            <Text size="label" weight="bold">
              Density, for these cards
            </Text>
            <ToggleGroup
              aria-label="Density"
              size="sm"
              isRequired
              value={[density]}
              onChange={([next]) => next && setDensity(densities.find((d) => d.value === next)!.value)}
              options={densities}
            />
          </Stack>
        </Stack>
      </Card>
      <Grid columns={{ base: 1, md: 3 }}>
        {flavors.map(({ value, label, emoji }) => (
          <div key={value} className="brand">
            <Provider brand={value} density={density}>
              <Card>
                <Heading level={4}>
                  <span aria-hidden>{emoji}</span> {label}
                </Heading>
                <Select label="Role" options={roles} defaultValue="edit" />
                <Switch defaultSelected>Email updates</Switch>
                <Button onPress={() => toast("Invite sent", { description: "Only pretend. Nobody got an email." })}>Send invite</Button>
              </Card>
            </Provider>
          </div>
        ))}
      </Grid>
    </Stack>
  );
}

const abilities = [
  {
    title: "It reads the reasons",
    text: `${facts.foundations} foundations say how things like space, color and states work. ${facts.decisions} decisions say why, what each one costs and what was not chosen, so an agent doesn't undo a choice it never heard about.`,
    source: "What get_decisions answers",
    code: facts.decision,
  },
  {
    title: "It writes by the rules",
    text: "The rules are sentences that can be followed, not a matter of taste. A prop or token that doesn't exist is an error while typing, and checks find raw colors and rebuilt components.",
    source: "From CLAUDE.md",
    code: facts.rules,
  },
  {
    title: "It contributes like the team",
    text: `People and agents follow the same guide. It says what belongs in the system, and ${facts.steps} steps say when a component is finished. The build stops when its guidance is missing, and each story is checked for accessibility in light and dark.`,
    source: "What belongs in the system",
    code: facts.belongs,
  },
];

export function BuiltIn(props: FlavorProps) {
  return (
    <Stack gap="chapter">
      <Brands {...props} />
      <Stack>
        <Stack gap="heading" maxWidth="lg">
          <Heading level={3} size="headline">
            An agent can work on the system, not only with it
          </Heading>
          <Text>Each point comes with a piece of the text that agents read.</Text>
        </Stack>
        {abilities.map(({ title, text, source, code }) => (
          <Card key={title}>
            <Grid columns={{ base: 1, lg: 2 }} align="center">
              <Stack gap="heading">
                <Heading level={4} size="titleLarge">
                  {title}
                </Heading>
                <Text>{text}</Text>
              </Stack>
              <CodeBlock isWrapped title={source} aria-label={source} code={code} />
            </Grid>
          </Card>
        ))}
      </Stack>
    </Stack>
  );
}
