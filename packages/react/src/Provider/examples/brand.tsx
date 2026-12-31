/** The colors of the brand, for the whole app or one section. */
import { Button, Card, Provider, Stack, Text, type Brand } from "@parfait-ui/react";

export function BrandSection({ brand, title }: { brand: Brand; title: string }) {
  return (
    <Provider brand={brand}>
      <Card>
        <Text weight="bold">{title}</Text>
        <Stack direction="row" gap="inline" wrap>
          <Button>Save</Button>
          <Button appearance="danger">Delete</Button>
        </Stack>
      </Card>
    </Provider>
  );
}
