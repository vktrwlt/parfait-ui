import { Text, useProvider } from "@parfait-ui/react";
import { useSyncExternalStore } from "react";

const dark = "(prefers-color-scheme: dark)";
const watch = (change: () => void) => {
  const query = matchMedia(dark);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
};

/** Whether the page is dark now, also when it follows the device. */
export function useIsDark() {
  const { theme } = useProvider();
  const device = useSyncExternalStore(watch, () => matchMedia(dark).matches);
  return theme === "system" ? device : theme === "dark";
}

const seeds = [
  [84, 104],
  [101, 88],
  [118, 112],
  [128, 82],
  [143, 99],
  [158, 86],
  [171, 110],
  [92, 121],
  [150, 120],
  [110, 72],
  [147, 73],
];
const berries = [
  [108, 303, 6],
  [126, 322, 8],
  [146, 304, 5],
  [152, 328, 6],
  [116, 339, 5],
  [138, 341, 4],
];

/** The same glass, small enough to stand beside the name. */
export const Logo = () => (
  <svg className="logo" viewBox="6 0 20 32" aria-hidden>
    <circle className="cherry" cx="16" cy="4.5" r="3" />
    <path className="component" d="M6 8h20l-1.500 6h-17z" />
    <path className="purpose" d="M7.500 14h17L23 20H9z" />
    <path className="raw" d="M9 20h14l-2.500 6h-9zM11 27.500h10v2h-10z" />
  </svg>
);

/** The same glass once more, with all but one of its layers faded. */
export function Slice({ layer }: { layer: "component" | "purpose" | "raw" }) {
  const shade = (name: string) => (name === layer ? name : `${name} faded`);
  return (
    <svg className="slice" viewBox="6 0 20 32" aria-hidden>
      <circle className="cherry faded" cx="16" cy="4.5" r="3" />
      <path className={shade("component")} d="M6 8h20l-1.500 6h-17z" />
      <path className={shade("purpose")} d="M7.500 14h17L23 20H9z" />
      <path className={shade("raw")} d="M9 20h14l-2.500 6h-9z" />
      <path className="raw faded" d="M11 27.500h10v2h-10z" />
    </svg>
  );
}

/** Three layers in a glass, one for each kind of token, with vanilla on top. */
function Glass() {
  return (
    <svg
      className="glass"
      viewBox="0 0 260 440"
      role="img"
      aria-label="A parfait in a glass. From the bottom: a layer of raw values, one of purposes, one of components, and vanilla with a cherry on top."
    >
      <path className="raw pour" d="M71 280 Q100 272 130 280 T189 280 L170 350 H90 Z" />
      {berries.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} className="raw-light pour" cx={x} cy={y} r={r} />
      ))}
      <path className="purpose pour pour-2" d="M51 205 Q90 197 130 205 T209 205 L189 281 Q160 289 130 281 T71 281 Z" />
      <path className="component pour pour-3" d="M29 124 H231 L209 206 Q170 214 130 206 T51 206 Z" />
      <g className="pour pour-4">
        <path
          className="vanilla"
          d="M31 131 C24 108 42 98 58 98 C54 72 84 60 100 68 C108 44 152 44 160 68 C178 60 206 72 202 98 C218 98 236 108 229 131 Q205 141 180 132 T130 133 T80 132 T31 131 Z"
        />
        {seeds.map(([x, y]) => (
          <circle key={`${x}-${y}`} className="seed" cx={x} cy={y} r="1.6" />
        ))}
        <path className="rim" d="M130 36 C132 20 142 10 156 6" />
        <circle className="cherry" cx="130" cy="44" r="16" />
        <path className="shine" d="M122 38 Q125 34 129 33" style={{ strokeWidth: 4 }} />
      </g>
      <path className="shine" d="M50 150 L88 318" />
      <path className="rim" d="M26 112 L90 350 H170 L234 112 M130 350 V404 M82 410 Q130 396 178 410 Z" />
      <path className="lead" d="M228 167.500 H262 M208 242.500 H262 M188 315 H262" />
    </svg>
  );
}

/** The way a color climbs from a raw value to a component. */
export function Parfait() {
  const isDark = useIsDark();
  return (
    <div className="parfait">
      <Glass />
      <div className="names">
        <div>
          <Text as="span" weight="bold">
            Component
          </Text>
          <code>button.bgPrimary</code>
        </div>
        <div>
          <Text as="span" weight="bold">
            Purpose
          </Text>
          <code>bg.primary</code>
        </div>
        <div>
          <Text as="span" weight="bold">
            Raw value
          </Text>
          <code>{isDark ? "accent300" : "accent600"}</code>
        </div>
      </div>
    </div>
  );
}
