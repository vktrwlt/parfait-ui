"use client";

import type { Brand } from "@parfait-ui/tokens";
import { I18nProvider, useLocale } from "react-aria-components";
import { createContext, useContext, useInsertionEffect, useLayoutEffect, useState, type ReactNode } from "react";

/** "system" follows the device. */
export type Theme = "system" | "light" | "dark";
/** One of the files in `packages/tokens/src/brand`. */
export type { Brand };
export type Density = "compact" | "normal" | "comfortable";

export interface ProviderSettings {
  theme: Theme;
  density: Density;
  setTheme: (theme: Theme) => void;
  setDensity: (density: Density) => void;
}

const Settings = createContext<ProviderSettings | null>(null);

export interface ProviderProps {
  children: ReactNode;
  /** The language, such as "de" or "ar-EG", for dates, numbers, built-in words and the reading direction. Without it, the device's, or the page's when the device's reads the other way. */
  locale?: string;
  /** Light or dark, when you control it yourself. Use with `onThemeChange`. */
  theme?: Theme;
  /** Light or dark at the start. @default "system" */
  defaultTheme?: Theme;
  /** Called when something calls `setTheme`. */
  onThemeChange?: (theme: Theme) => void;
  /** The look of the app, or of a section: its main color, the greys that go with it, and any font or corners of its own. Without it, the default brand. */
  brand?: Brand;
  /** How much space components have, when you control it yourself. Use with `onDensityChange`. */
  density?: Density;
  /** How much space components have at the start. @default "normal" */
  defaultDensity?: Density;
  /** Called when something calls `setDensity`. */
  onDensityChange?: (density: Density) => void;
}

/** A value the app controls, or one kept here. */
function useSetting<T>(value: T | undefined, initial: T, onChange: ((value: T) => void) | undefined) {
  const [own, setOwn] = useState(initial);
  const set = (next: T) => {
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };
  return [value ?? own, set] as const;
}

/** Sets an attribute on <html>, before any component inside measures itself. */
function usePageAttribute(name: string, value: string | undefined) {
  useInsertionEffect(() => {
    if (value === undefined) return;
    const page = document.documentElement;
    const before = page.getAttribute(name);
    page.setAttribute(name, value);
    return () => (before === null ? page.removeAttribute(name) : page.setAttribute(name, before));
  }, [name, value]);
}

/** Sets the language and direction on the page, or on a section inside it. */
function Direction({ isPage, children }: { isPage: boolean; children: ReactNode }) {
  const { locale, direction } = useLocale();
  usePageAttribute("lang", isPage ? locale : undefined);
  usePageAttribute("dir", isPage ? direction : undefined);
  return isPage ? (
    children
  ) : (
    <div lang={locale} dir={direction}>
      {children}
    </div>
  );
}

/** The page's language, unless it is missing or not written as one, such as "en_US", which browsers refuse. */
function languageOf(page: HTMLElement) {
  try {
    return Intl.getCanonicalLocales(page.lang || [])[0];
  } catch {
    return undefined;
  }
}

/**
 * The device's language, unless it reads the other way from the page. Popups and arrow keys follow it, so an English
 * page on an Arabic phone would have mirrored menus. Then it is the page's own.
 */
function useDefaultLocale() {
  const { locale, direction } = useLocale();
  const [pageLocale, setPageLocale] = useState<string>();
  useLayoutEffect(() => {
    const page = document.documentElement;
    const own = getComputedStyle(page).direction;
    setPageLocale(own === direction ? undefined : (languageOf(page) ?? (own === "rtl" ? "ar" : "en-US")));
  }, [direction]);
  return pageLocale ?? locale;
}

/**
 * Sets light or dark mode, the brand and the density for everything inside. Put one around the app.
 *
 * Any component inside can read and change them: `const { theme, density, setTheme, setDensity } = useProvider()`.
 * A `Provider` inside another one changes only its own section, and only the settings you give it.
 */
export function Provider({ children: content, locale, theme, defaultTheme, onThemeChange, brand, density, defaultDensity, onDensityChange }: ProviderProps) {
  const parent = useContext(Settings);
  const defaultLocale = useDefaultLocale();
  const children = locale ? (
    <I18nProvider locale={locale}>
      <Direction isPage={!parent}>{content}</Direction>
    </I18nProvider>
  ) : parent ? (
    content
  ) : (
    <I18nProvider locale={defaultLocale}>{content}</I18nProvider>
  );
  const [ownTheme, setOwnTheme] = useSetting(theme, defaultTheme ?? "system", onThemeChange);
  const [ownDensity, setOwnDensity] = useSetting(density, defaultDensity ?? "normal", onDensityChange);
  // Inside another Provider, what isn't set here still belongs to the outer one.
  const hasTheme = !parent || theme !== undefined || defaultTheme !== undefined;
  const hasDensity = !parent || density !== undefined || defaultDensity !== undefined;

  const settings: ProviderSettings = {
    theme: hasTheme ? ownTheme : parent.theme,
    setTheme: hasTheme ? setOwnTheme : parent.setTheme,
    density: hasDensity ? ownDensity : parent.density,
    setDensity: hasDensity ? setOwnDensity : parent.setDensity,
  };
  return (
    <Settings value={settings}>
      {parent ? (
        <div data-slot="provider" data-theme={hasTheme ? ownTheme : undefined} data-brand={brand} data-density={hasDensity ? ownDensity : undefined}>
          {children}
        </div>
      ) : (
        <>
          {/* The styles look for it and set the whole page. It is part of what a server sends, so the first moment is right too. */}
          <div hidden data-slot="page-settings" data-page-theme={ownTheme} data-page-brand={brand} data-page-density={ownDensity} />
          {children}
        </>
      )}
    </Settings>
  );
}

/** The current theme and density, and how to change them. For a switch in your app's settings. */
export function useProvider(): ProviderSettings {
  const settings = useContext(Settings);
  if (!settings) throw new Error("useProvider needs a <Provider> around the app.");
  return settings;
}
