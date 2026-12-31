"use client";

import { bar, barHeader, barValue, fieldLabel, sliderFill, sliderThumb, sliderTrack } from "@parfait-ui/styles";
import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { Label, Slider as AriaSlider, SliderFill, SliderOutput, SliderThumb, SliderTrack, type SliderProps as AriaSliderProps } from "react-aria-components";
import { withClass } from "../withClass.js";
import type { TestId } from "../shared.js";

export interface SliderProps extends Omit<AriaSliderProps<number>, "children" | "orientation" | "onChangeEnd">, TestId {
  ref?: Ref<HTMLDivElement>;
  /** Its name, above the line. Without one, give an `aria-label`. */
  label?: ReactNode;
  /** Receives the number while it moves, not an event. */
  onChange?: (value: number) => void;
  /** Receives the number once it is let go. Use it for slow work, such as saving. */
  onChangeEnd?: (value: number) => void;
  /** @default 0 */
  minValue?: number;
  /** @default 100 */
  maxValue?: number;
  /** @default 1 */
  step?: number;
  /** How the number is written, such as `{ style: "percent" }`. */
  formatOptions?: Intl.NumberFormatOptions;
  /** Shows the value without letting anyone change it. They can still reach it, and a form still sends it. */
  isReadOnly?: boolean;
  /** What a form sends it as. */
  name?: string;
}

/** Pick a rough amount by dragging, such as volume. For an exact one, use `NumberField`. */
export function Slider({ label, name, className, isReadOnly, value, defaultValue, onChange, onChangeEnd, ...props }: SliderProps) {
  // React Aria has no read-only slider. This one keeps the number, and leaves out changes while it is read-only.
  const [own, setOwn] = useState(defaultValue ?? props.minValue ?? 0);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (isReadOnly) input.current?.setAttribute("aria-readonly", "true");
    else input.current?.removeAttribute("aria-readonly");
  }, [isReadOnly]);
  return (
    <AriaSlider<number>
      data-slot="slider"
      // React Aria says it of the thumb only, but the label and value are off too.
      render={(dom) => <div {...dom} aria-disabled={props.isDisabled || undefined} />}
      {...props}
      data-readonly={isReadOnly || undefined}
      value={value ?? own}
      onChange={(next) => {
        if (isReadOnly) return;
        setOwn(next);
        onChange?.(next);
      }}
      onChangeEnd={isReadOnly ? undefined : onChangeEnd}
      className={withClass(bar, className)}
    >
      {label && (
        <div className={barHeader}>
          <Label className={fieldLabel}>{label}</Label>
          <SliderOutput className={barValue} />
        </div>
      )}
      <SliderTrack className={sliderTrack}>
        <SliderFill className={sliderFill} />
        <SliderThumb inputRef={input} name={name} className={sliderThumb} />
      </SliderTrack>
    </AriaSlider>
  );
}
