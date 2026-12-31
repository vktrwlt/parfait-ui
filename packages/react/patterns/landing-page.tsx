/** A marketing page: `display` titles, `chapter` between its parts, and the same buttons and cards as in an app. */
import { Button, Disclosure, Grid, Heading, Stack, Text } from "@parfait-ui/react";

const benefits = [
  ["Lists that share themselves", "Everyone on the move sees what is left, and who does it."],
  ["Dates that hold", "Change one day and the days after it move along."],
  ["Nothing left behind", "Every box has a room, so it lands where it belongs."],
] as const;

export function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <Stack as="main" gap="chapter" center maxWidth="xl" paddingX={4} paddingY={12}>
      <Stack as="header" gap="section" align="start" maxWidth="lg">
        <Stack gap="display">
          <Heading level={1} size="displayLarge">
            Move office without the chaos
          </Heading>
          <Text size="bodyLarge" color="muted">
            Harbor turns one big move into small jobs, and tells each person which one is next.
          </Text>
        </Stack>
        <Stack direction="row" gap="inline" wrap>
          <Button size="lg" onPress={onStart}>
            Start free
          </Button>
          <Button size="lg" appearance="secondary">
            See a real move
          </Button>
        </Stack>
      </Stack>

      <Stack as="section" gap="section">
        <Heading level={2} size="display">
          Everyone knows what to do
        </Heading>
        <Grid columns={{ base: 1, md: 3 }} gap="section">
          {benefits.map(([title, text]) => (
            <Stack key={title} gap="heading">
              <Heading level={3} size="titleLarge">
                {title}
              </Heading>
              <Text color="muted">{text}</Text>
            </Stack>
          ))}
        </Grid>
      </Stack>

      <Stack as="section" gap="section" maxWidth="lg">
        <Heading level={2} size="display">
          Questions people ask
        </Heading>
        <Disclosure.Group
          items={[
            { title: "What does it cost?", content: <Text>Nothing for the first move. After that, $12 a month for the whole team.</Text> },
            { title: "Can we bring our own list?", content: <Text>Yes. Paste it in, and Harbor makes a job of each line.</Text> },
          ]}
        />
      </Stack>
    </Stack>
  );
}
