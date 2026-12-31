/** Cards, up to three side by side. */
import { Card, Carousel, Text } from "@parfait-ui/react";

const stories = ["Harbor", "Quay", "Lighthouse", "Pier", "Marina"];

export function StoryCards() {
  return (
    <Carousel
      aria-label="Customer stories"
      itemsPerView={3}
      items={stories.map((name) => (
        <Card key={name} gap="title">
          <Text weight="bold">{name}</Text>
          <Text color="muted">How they halved the time to plan.</Text>
        </Card>
      ))}
    />
  );
}
