"use client";

import { resizable, resizableHandle, resizablePane } from "@parfait-ui/styles";
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { join, type TestId } from "../shared.js";

export interface ResizableProps extends TestId {
  /** Exactly two: what is before the line, and what is after. For three areas, put another `Resizable` in one. */
  children: [ReactNode, ReactNode];
  /** Names the line for screen readers, such as "Width of the list". */
  "aria-label": string;
  /** "vertical" stacks them. @default "horizontal" */
  orientation?: "horizontal" | "vertical";
  /** The first one's part of the room, in percent. @default 50 */
  defaultSize?: number;
  /** In percent. @default 20 */
  minSize?: number;
  /** In percent. @default 80 */
  maxSize?: number;
  /** Receives the first one's percentage once the line is let go. Use it to remember the size. */
  onResizeEnd?: (size: number) => void;
  className?: string;
}

/** Two areas with a line between that can be dragged, or moved with the arrow keys. Fills its container, so give that a height. */
export function Resizable({
  children,
  "aria-label": label,
  orientation = "horizontal",
  defaultSize = 50,
  minSize = 20,
  maxSize = 80,
  onResizeEnd,
  className,
  "data-testid": testId,
}: ResizableProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(defaultSize);
  const latest = useRef(defaultSize);
  const [isDragging, setDragging] = useState(false);
  const isRow = orientation === "horizontal";
  const change = (next: number) => {
    latest.current = Math.round(Math.min(maxSize, Math.max(minSize, next)) * 10) / 10;
    setSize(latest.current);
  };
  const isRtl = () => !!root.current && getComputedStyle(root.current).direction === "rtl";

  const onPointerMove = (event: PointerEvent) => {
    if (!isDragging || !root.current) return;
    const box = root.current.getBoundingClientRect();
    const part = isRow ? (event.clientX - box.left) / box.width : (event.clientY - box.top) / box.height;
    change((isRow && isRtl() ? 1 - part : part) * 100);
  };
  const stop = () => {
    if (!isDragging) return;
    setDragging(false);
    onResizeEnd?.(latest.current);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const [less, more] = isRow ? (isRtl() ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"]) : ["ArrowUp", "ArrowDown"];
    const step = event.shiftKey ? 10 : 2;
    const next = { [less!]: size - step, [more!]: size + step, Home: minSize, End: maxSize }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    change(next);
    onResizeEnd?.(latest.current);
  };

  return (
    <div ref={root} data-slot="resizable" data-testid={testId} data-orientation={orientation} className={join(resizable, className)}>
      <div id={id} className={resizablePane} style={{ flex: `0 1 ${size}%` }}>
        {children[0]}
      </div>
      <div
        role="separator"
        tabIndex={0}
        aria-label={label}
        aria-controls={id}
        // The line's own direction, which is across the areas.
        aria-orientation={isRow ? "vertical" : "horizontal"}
        aria-valuenow={Math.round(size)}
        aria-valuemin={minSize}
        aria-valuemax={maxSize}
        data-dragging={isDragging || undefined}
        className={resizableHandle}
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          setDragging(true);
        }}
        onPointerMove={onPointerMove}
        onPointerUp={stop}
        onPointerCancel={stop}
      />
      <div className={resizablePane}>{children[1]}</div>
    </div>
  );
}
