/** Cards in one column on phones, two on tablets and three on wide screens. */
import { Card, Grid, Heading, Text } from "@parfait-ui/react";

export function Plans({ plans }: { plans: { name: string; price: string }[] }) {
  return (
    <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
      {plans.map((plan) => (
        <Card key={plan.name} gap="title">
          <Heading level={3}>{plan.name}</Heading>
          <Text color="muted">{plan.price} a month</Text>
        </Card>
      ))}
    </Grid>
  );
}
