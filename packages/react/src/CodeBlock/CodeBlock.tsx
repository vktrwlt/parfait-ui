"use client";

import { codeBlock, codeCopy, codeFrame, codeHeader, codeLine, codeScroller, codeText, type CodeBlockVariants } from "@parfait-ui/styles";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "../Button/Button.js";
import { IconCheck, IconCopy, IconX } from "@parfait-ui/icons";
import { join, type TestId } from "../shared.js";
import { useScrollStop } from "../useScrollStop.js";

export interface CodeBlockProps extends TestId {
  /** The code itself. This is also what the button copies. */
  code: string;
  /** Above the code, such as a file name or "Terminal". */
  title?: ReactNode;
  /** What it is, for screen readers. @default "Code" */
  "aria-label"?: string;
  /** Numbers the lines, for code people talk about. */
  hasLineNumbers?: boolean;
  /** Lines to point out, from 1. */
  highlightedLines?: number[];
  /** Colors the lines that start with + and -. */
  isDiff?: boolean;
  /** Long lines continue on the next one, instead of scrolling sideways. */
  isWrapped?: boolean;
  /** `danger` for the output of something that failed. @default "neutral" */
  tone?: CodeBlockVariants["tone"];
  /** Draws a line your own way, such as with colors from a highlighter. */
  renderLine?: (line: string, index: number) => ReactNode;
  className?: string;
}

/** Code, or what a program printed, with a button to copy it. For a word of code in a sentence, use `<code>` inside `Text`. */
export function CodeBlock({
  code,
  title,
  "aria-label": label = "Code",
  hasLineNumbers,
  highlightedLines,
  isDiff,
  isWrapped,
  tone,
  renderLine,
  className,
  "data-testid": testId,
}: CodeBlockProps) {
  const scroller = useScrollStop(label);
  const [result, setResult] = useState<"Copied" | "Couldn't copy">();
  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(undefined), 2000);
    return () => clearTimeout(timer);
  }, [result]);
  const onCopy = async () => {
    try {
      // Missing on pages without https.
      await navigator.clipboard.writeText(code);
      setResult("Copied");
    } catch {
      setResult("Couldn't copy");
    }
  };
  const copy = (
    <Button appearance="ghost" size="sm" aria-label={result ?? "Copy"} onPress={() => void onCopy()}>
      {result === "Copied" ? <IconCheck /> : result ? <IconX /> : <IconCopy />}
    </Button>
  );
  const kindOf = (line: string, i: number) => {
    if (highlightedLines?.includes(i + 1)) return "highlighted";
    if (isDiff && line.startsWith("+")) return "added";
    if (isDiff && line.startsWith("-")) return "removed";
    return undefined;
  };
  return (
    <div data-slot="code-block" data-testid={testId} className={join(codeBlock({ tone }), className)}>
      {title && (
        <div className={codeHeader}>
          <span>{title}</span>
          {copy}
        </div>
      )}
      <div className={codeFrame}>
        {!title && (
          <div data-slot="code-copy" className={codeCopy}>
            {copy}
          </div>
        )}
        <div ref={scroller} className={codeScroller}>
          <pre className={codeText} data-numbered={hasLineNumbers || undefined} data-wrap={isWrapped || undefined}>
            {code
              .replace(/\n$/, "")
              .split("\n")
              .map((line, i) => (
                <code key={i} data-kind={kindOf(line, i)} className={codeLine}>
                  {renderLine ? renderLine(line, i) : line}
                  {"\n"}
                </code>
              ))}
          </pre>
        </div>
      </div>
    </div>
  );
}
