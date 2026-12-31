/** A header that stays at the top, and the title of each section that stays under it while its part scrolls by. */
import { Box, Button, Card, Heading, ScrollArea, Stack, Text } from "@parfait-ui/react";
import { core } from "@parfait-ui/react/tokens";

const days = ["Monday", "Tuesday", "Wednesday"];
const orders = ["Olive oil, 12 bottles", "Coffee beans, 8 bags", "Paper cups, 500", "Oat milk, 24 cartons"];
const headerHeight = core.size.controlLg;

export function OrdersByDay() {
  return (
    // On a page of your own, leave the `ScrollArea` out: then they stay at the top of the window.
    <Card>
      <ScrollArea aria-label="Orders by day">
        <Stack
          as="header"
          direction="row"
          align="center"
          justify="between"
          bg="default"
          paddingX={3}
          style={{ position: "sticky", top: 0, zIndex: core.zIndex.header, height: headerHeight }}
        >
          <Heading level={2} size="title">
            Orders
          </Heading>
          <Button size="sm">Add order</Button>
        </Stack>
        {days.map((day) => (
          <Stack as="section" key={day} gap={0}>
            <Box bg="subtle" paddingX={3} paddingY={2} style={{ position: "sticky", top: headerHeight, zIndex: core.zIndex.sticky }}>
              <Heading level={3} size="titleSmall">
                {day}
              </Heading>
            </Box>
            <Stack as="ul" gap="choices" padding={3}>
              {orders.map((order) => (
                <Text as="li" key={order}>
                  {order}
                </Text>
              ))}
            </Stack>
          </Stack>
        ))}
      </ScrollArea>
    </Card>
  );
}
