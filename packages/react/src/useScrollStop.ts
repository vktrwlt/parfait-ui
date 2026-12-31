import { useEffect, useRef } from "react";

const reachable = "a[href], button, input, select, textarea, [tabindex]";

/**
 * A scrolling area must be reachable by keyboard, but one that fits would be a pointless stop.
 * Without a label it is the text of a dialog: it takes the dialog's name, and is no stop when something in it already is.
 */
export function useScrollStop(label?: string) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => {
      const scrolls = element.scrollWidth > element.clientWidth || element.scrollHeight > element.clientHeight;
      if (scrolls && (label || !element.querySelector(reachable))) {
        element.tabIndex = 0;
        element.setAttribute("role", "group");
        if (label) element.setAttribute("aria-label", label);
        else element.setAttribute("aria-labelledby", element.closest("[role=dialog], [role=alertdialog]")?.getAttribute("aria-labelledby") ?? "");
      } else for (const name of ["tabindex", "role", "aria-label", "aria-labelledby"]) element.removeAttribute(name);
    };
    // The observer only answers a moment later.
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    for (const child of element.children) observer.observe(child);
    return () => observer.disconnect();
  }, [label]);
  return ref;
}
