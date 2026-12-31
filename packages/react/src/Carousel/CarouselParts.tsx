"use client";

import { carousel, carouselControls, carouselItem, carouselList, carouselStatus, type CarouselVariants } from "@parfait-ui/styles";
import { Children, createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "../Button/Button.js";
import { IconChevronLeft, IconChevronRight } from "@parfait-ui/icons";
import { join, type TestId } from "../shared.js";

const PerView = createContext<CarouselVariants["itemsPerView"]>(1);

export interface CarouselProps extends TestId {
  /** Names it for screen readers, such as "Photos of the office". */
  "aria-label": string;
  /** The pictures or cards. */
  items?: ReactNode[];
  /** The parts of `Carousel`, placed by hand. Only for what `items` can't do. */
  children?: ReactNode;
  /** How many fit side by side on a wide screen. Phones always show one. @default 1 */
  itemsPerView?: CarouselVariants["itemsPerView"];
  className?: string;
}

/**
 * Pictures or cards in a row to move through, by swiping, scrolling or its buttons. It never moves by itself.
 *
 * Many people see only the first one, so nothing important belongs further along. When there is room, use a `Grid`.
 */
export function CarouselRoot({
  "aria-label": label,
  items,
  children = items?.map((item, i) => <CarouselItem key={i}>{item}</CarouselItem>),
  itemsPerView = 1,
  className,
  "data-testid": testId,
}: CarouselProps) {
  const list = useRef<HTMLUListElement>(null);
  const count = Children.toArray(children).length;
  const [place, setPlace] = useState({ first: 1, last: 1, isStart: true, isEnd: count <= 1 });

  const update = useCallback(() => {
    const el = list.current;
    if (!el) return;
    const area = el.getBoundingClientRect();
    const seen = [...el.children].flatMap((item, i) => {
      const box = item.getBoundingClientRect();
      const middle = (box.left + box.right) / 2;
      return middle > area.left && middle < area.right ? [i + 1] : [];
    });
    if (!seen.length) return;
    const moved = Math.abs(el.scrollLeft); // Negative when reading right to left.
    const next = { first: seen[0]!, last: seen[seen.length - 1]!, isStart: moved < 2, isEnd: moved + el.clientWidth > el.scrollWidth - 2 };
    setPlace((now) => (JSON.stringify(now) === JSON.stringify(next) ? now : next));
  }, []);
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update, count]);

  /** Whether the focus is on one of the buttons. */
  const isHeld = useRef(false);
  useLayoutEffect(() => {
    // At the first and last one a button turns off, which would drop the focus. In the list, the arrow keys go on.
    const now = document.activeElement;
    if (!isHeld.current || (now !== document.body && !now?.matches(":disabled"))) return;
    isHeld.current = false;
    list.current?.focus({ preventScroll: true });
  }, [place]);

  const move = (step: 1 | -1) => {
    const el = list.current;
    const target = el?.children[step === 1 ? place.first : place.first - 2] as HTMLElement | undefined;
    if (!el || !target) return;
    const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isRtl = getComputedStyle(el).direction === "rtl";
    const [a, b] = [target.getBoundingClientRect(), el.getBoundingClientRect()];
    el.scrollBy({ left: isRtl ? a.right - b.right : a.left - b.left, behavior: isStill ? "auto" : "smooth" });
  };

  return (
    <PerView value={itemsPerView}>
      <section data-slot="carousel" data-testid={testId} aria-roledescription="carousel" aria-label={label} className={join(carousel, className)}>
        {/* Reachable by keyboard, where the arrow keys scroll it. */}
        <ul ref={list} tabIndex={0} aria-label={label} onScroll={update} className={carouselList}>
          {children}
        </ul>
        <div
          onFocus={() => {
            isHeld.current = true;
          }}
          onBlur={(event) => {
            isHeld.current = event.target.matches(":disabled");
          }}
          className={carouselControls}
        >
          <span role="status" className={carouselStatus}>
            {place.first === place.last ? place.first : `${place.first}–${place.last}`} of {count}
          </span>
          <Button appearance="secondary" size="sm" aria-label="Previous" isDisabled={place.isStart} onPress={() => move(-1)}>
            <IconChevronLeft />
          </Button>
          <Button appearance="secondary" size="sm" aria-label="Next" isDisabled={place.isEnd} onPress={() => move(1)}>
            <IconChevronRight />
          </Button>
        </div>
      </section>
    </PerView>
  );
}

export interface CarouselItemProps extends TestId {
  children: ReactNode;
  className?: string;
}

/** One picture or card. */
export function CarouselItem({ children, className, "data-testid": testId }: CarouselItemProps) {
  return (
    <li data-slot="carousel-item" data-testid={testId} className={join(carouselItem({ itemsPerView: useContext(PerView) }), className)}>
      {children}
    </li>
  );
}
