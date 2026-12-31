import { createContext, useCallback, useContext, useEffect, useState } from "react";

type Show = (letters: string) => () => void;

/** Tells the button around it which letters stand in for a picture. */
export const ShowsLetters = createContext<Show | undefined>(undefined);

/** For what shows letters that aren't in its name, such as an `Avatar` without a picture. */
export function useShowsLetters(letters: string | undefined) {
  const show = useContext(ShowsLetters);
  useEffect(() => (letters && show ? show(letters) : undefined), [letters, show]);
}

/**
 * The name of a button, with the letters shown in it. People who control the computer by voice say what they see, so
 * "click SR" has to find the button named "Your account, Sam Rivera".
 */
export function useNameWithLetters(label: string | undefined) {
  const [shown, setShown] = useState<string[]>([]);
  const show = useCallback<Show>((letters) => {
    setShown((all) => [...all, letters]);
    return () => setShown((all) => all.toSpliced(all.indexOf(letters), 1));
  }, []);
  const words = label?.split(/[^\p{L}\p{N}]+/u);
  const missing = [...new Set(shown)].filter((letters) => !words?.includes(letters));
  return { show, name: label && [label, ...missing].join(", ") };
}
