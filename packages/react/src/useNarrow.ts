import { media } from "@parfait-ui/styles";
import { useSyncExternalStore } from "react";

const watch = (update: () => void) => {
  const query = matchMedia(media.md);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
};

/** Whether the screen is narrower than a tablet's. On a server, no. */
export const useNarrow = () =>
  useSyncExternalStore(
    watch,
    () => !matchMedia(media.md).matches,
    () => false,
  );
