import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(cleanup);

// The tests run without a real browser, which has no layout. What depends on sizes is tested in the stories.
class NoSize {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= NoSize;
globalThis.IntersectionObserver ??= NoSize as unknown as typeof IntersectionObserver;
globalThis.CSS ??= { escape: (text: string) => text.replace(/[^\w-]/g, "\\$&"), supports: () => true } as unknown as typeof CSS;
// A computer: `md` and wider match, and nothing about motion or colors does.
const fits = (media: string) => Number(/min-width:\s*(\d+)/.exec(media)?.[1] ?? Infinity) <= 1280;
window.matchMedia ??= (media) => ({
  media,
  matches: fits(media),
  onchange: null,
  addEventListener() {},
  removeEventListener() {},
  addListener() {},
  removeListener() {},
  dispatchEvent: () => false,
});
Element.prototype.scrollIntoView ??= () => {};
Element.prototype.scrollTo ??= () => {};
Element.prototype.getAnimations ??= () => [];
