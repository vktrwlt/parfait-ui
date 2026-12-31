/** Light, dark and density switches that are remembered on this device. */
import { Provider, RadioGroup, Stack, useProvider, type Density, type Theme } from "@parfait-ui/react";
import { useState, type ReactNode } from "react";

const saved = <T extends string>(key: string, options: readonly T[], otherwise: T) =>
  options.find((option) => option === localStorage.getItem(key)) ?? otherwise;

export function App({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState(() => saved<Theme>("theme", ["system", "light", "dark"], "system"));
  const [density, setDensity] = useState(() => saved<Density>("density", ["compact", "normal", "comfortable"], "normal"));
  return (
    <Provider
      theme={theme}
      onThemeChange={(next) => {
        setTheme(next);
        localStorage.setItem("theme", next);
      }}
      density={density}
      onDensityChange={(next) => {
        setDensity(next);
        localStorage.setItem("density", next);
      }}
    >
      {children}
    </Provider>
  );
}

/** Works anywhere inside the Provider. */
export function AppearanceSettings() {
  const { theme, setTheme, density, setDensity } = useProvider();
  return (
    <Stack gap="fields">
      <RadioGroup
        label="Theme"
        value={theme}
        onChange={(value) => setTheme(value as Theme)}
        options={[
          { value: "system", label: "Same as this device" },
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
        ]}
      />
      <RadioGroup
        label="Density"
        value={density}
        onChange={(value) => setDensity(value as Density)}
        options={[
          { value: "compact", label: "Compact", description: "Fits the most on the screen." },
          { value: "normal", label: "Normal" },
          { value: "comfortable", label: "Comfortable", description: "More space, and bigger targets for fingers." },
        ]}
      />
    </Stack>
  );
}
