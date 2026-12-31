/** Around the whole app, once. */
import { Provider } from "@parfait-ui/react";
import type { ReactNode } from "react";

export function Root({ children }: { children: ReactNode }) {
  return (
    <Provider defaultTheme="system" defaultDensity="normal">
      {children}
    </Provider>
  );
}
