/** A list beside its details, in a size people choose. */
import { Box, Resizable, Text } from "@parfait-ui/react";

export function MailLayout(props: { onResizeEnd?: (size: number) => void }) {
  return (
    <Box border="default" radius="lg" style={{ height: 280 }}>
      <Resizable aria-label="Width of the list" defaultSize={35} minSize={25} maxSize={60} onResizeEnd={props.onResizeEnd}>
        <Box padding={4}>
          <Text weight="bold">Messages</Text>
        </Box>
        <Box padding={4}>
          <Text>Pick a message to read it here.</Text>
        </Box>
      </Resizable>
    </Box>
  );
}
