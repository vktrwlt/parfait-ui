import { brands } from "@parfait-ui/tokens";
import { type Brand, Button, Provider, useProvider } from "@parfait-ui/react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";

const brand = Object.keys(brands).at(-1) as Brand;

afterEach(() => vi.restoreAllMocks());

const page = () => {
  const { pageTheme, pageBrand, pageDensity } = document.querySelector<HTMLElement>("[data-slot=page-settings]")?.dataset ?? {};
  return [pageTheme, pageBrand, pageDensity];
};

test("a page from a server has its settings, before any code runs", () => {
  const html = renderToString(
    <Provider brand={brand} defaultTheme="dark" defaultDensity="compact">
      Text
    </Provider>,
  );
  for (const setting of ['data-page-theme="dark"', `data-page-brand="${brand}"`, 'data-page-density="compact"']) expect(html).toContain(setting);
});

function Settings({ name = "Dark" }: { name?: string }) {
  const { theme, density, setTheme } = useProvider();
  return <Button onPress={() => setTheme("dark")}>{`${name}: ${theme}, ${density}`}</Button>;
}

test("sets the page, changes it, and cleans up after itself", async () => {
  const onThemeChange = vi.fn();
  const { unmount } = render(
    <Provider brand={brand} defaultTheme="light" defaultDensity="compact" onThemeChange={onThemeChange}>
      <Settings />
    </Provider>,
  );
  expect(page()).toEqual(["light", brand, "compact"]);
  await userEvent.click(screen.getByRole("button", { name: "Dark: light, compact" }));
  expect(page()[0]).toBe("dark");
  expect(onThemeChange).toHaveBeenCalledExactlyOnceWith("dark");
  unmount();
  expect(page()).toEqual([undefined, undefined, undefined]);
});

test("one inside another changes only its own section", async () => {
  render(
    <Provider defaultTheme="light">
      <Settings name="Page" />
      <Provider defaultTheme="light" density="compact">
        <Settings name="Section" />
      </Provider>
    </Provider>,
  );
  await userEvent.click(screen.getByRole("button", { name: /Section/ }));
  expect(screen.getByRole("button", { name: "Section: dark, compact" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Page: light, normal" })).toBeTruthy();
  expect(page()[0]).toBe("light");
});

test("a language sets the direction", () => {
  render(<Provider locale="ar-EG">Text</Provider>);
  expect([document.documentElement.lang, document.documentElement.dir]).toEqual(["ar-EG", "rtl"]);
});

test("useProvider says what is missing without one", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  expect(() => render(<Settings />)).toThrow("useProvider needs a <Provider> around the app.");
});
