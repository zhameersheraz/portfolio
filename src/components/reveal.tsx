"use client";

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

/**
 * Reveals its children once, when they enter the viewport.
 * Ambient motion only. No parallax, no scroll-jumping.
 * Falls back to visible if IntersectionObserver is missing or motion is reduced.
 *
 * One scroll listener and one animation frame for the whole page, not one per
 * element. The elements waiting are held in a single set and checked together.
 */
type Waiter = { el: HTMLElement; show: () => void };

const waiting = new Set<Waiter>();
let frame = 0;
let listening = false;

/**
 * The reveal point. An element is shown once its top edge is above this line.
 * It is deliberately not the bottom of the viewport, so an element starts to
 * appear just before it scrolls into view rather than popping in at the edge.
 */
function revealLimit(): number {
  return window.innerHeight * 0.92;
}

function pump() {
  frame = 0;
  const limit = revealLimit();
  for (const w of Array.from(waiting)) {
    // The top edge above the limit, not "intersecting". An element the reader
    // has already scrolled past is above the viewport, and an observer that
    // only fires on intersection never reports it, so anything skipped over
    // stayed at zero opacity forever. Dragging the scrollbar or pressing End
    // left twenty six blocks of the home page invisible.
    if (w.el.getBoundingClientRect().top < limit) {
      waiting.delete(w);
      w.show();
    }
  }
  if (waiting.size) schedule();
  else stopListening();
}

function schedule() {
  if (frame) return;
  frame = requestAnimationFrame(pump);
}

function startListening() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
}

function stopListening() {
  if (!listening || waiting.size) return;
  listening = false;
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
}

export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  /**
   * Play on mount instead of on scroll. Anything already above the fold takes
   * the early-out below and appears instantly without animating, which is right
   * for a section the reader has not scrolled to yet and wrong for the hero,
   * where the point is that the page assembles itself as it loads.
   */
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(true);
      return;
    }

    // Already in view on first paint (above the fold): show without animating.
    if (!immediate && el.getBoundingClientRect().top < revealLimit()) {
      setShown(true);
      return;
    }

    const waiter: Waiter = { el, show: () => setShown(true) };
    waiting.add(waiter);
    startListening();
    schedule();

    return () => {
      waiting.delete(waiter);
      stopListening();
    };
  }, [immediate]);

  // createElement instead of <Tag ...>. A dynamic tag typed as ElementType
  // collapses its JSX props to `never` under this TS config, so JSX fails to
  // type-check. createElement carries the props through without that.
  return createElement(
    Tag,
    {
      ref,
      "data-reveal": shown ? "in" : "out",
      style: delay ? { transitionDelay: `${delay}ms` } : undefined,
      className: `[transition:opacity_.6s_cubic-bezier(.22,.61,.36,1),transform_.6s_cubic-bezier(.22,.61,.36,1)] ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      } ${className}`,
    },
    children,
  );
}
