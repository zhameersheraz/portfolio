"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom pointer.
 *
 * Two pieces. A six pixel dot that sits exactly on the cursor, and a thin
 * ring that follows it on a short leash. The dot never lags, so where the
 * pointer is is never in doubt; the ring is what carries the motion.
 *
 * Over something that can be pressed the ring opens up, picks up the accent
 * colour and grows a three-quarter arc that turns slowly, like a sight
 * lining up on a target. While a button is held the ring pulls in toward the
 * dot, so a press is answered in the same gesture.
 *
 * Over a text field the whole thing gets out of the way and the native text
 * caret comes back. Replacing the caret on a form is not a flourish, it is a
 * bug.
 *
 * The ring's position is eased toward the pointer in a requestAnimationFrame
 * loop that stops once the ring has caught up, so an idle page runs no
 * animation frames. The easing is frame-rate independent, and under
 * reduced motion the ring snaps to the pointer instead of trailing it.
 *
 * Only ever enabled on a device with a real hovering pointer. The native
 * cursor is removed with a class that JavaScript adds only after this
 * component has mounted and confirmed the pointer is fine, so there is never
 * a moment where the page has no cursor at all.
 */
type Variant = "idle" | "active" | "text";

export function Cursor() {
  const root = useRef<HTMLDivElement | null>(null);
  const dot = useRef<HTMLDivElement | null>(null);
  const ring = useRef<HTMLDivElement | null>(null);
  const [variant, setVariant] = useState<Variant>("idle");
  const [live, setLive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    const html = document.documentElement;
    html.classList.add("has-custom-cursor");
    setLive(true);

    let x = 0;
    let y = 0;
    let rx = 0;
    let ry = 0;
    let seen = false;
    let raf = 0;
    let last = 0;

    const place = (el: HTMLDivElement | null, px: number, py: number) => {
      if (el) el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    };

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 16.67;
      last = now;
      // Exponential ease toward the pointer. 0.84 per 60hz frame is about
      // a quarter of a second to settle: visibly soft, never in the way.
      const k = calm.matches ? 1 : 1 - Math.pow(0.84, dt / 16.67);
      rx += (x - rx) * k;
      ry += (y - ry) * k;

      const done = Math.abs(x - rx) < 0.05 && Math.abs(y - ry) < 0.05;
      if (done) {
        rx = x;
        ry = y;
        raf = 0;
        last = 0;
      }
      place(ring.current, rx, ry);
      if (!done) raf = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        seen = true;
        rx = x;
        ry = y;
        place(ring.current, rx, ry);
      }
      place(dot.current, x, y);
      schedule();
    };

    const onOver = (e: PointerEvent) => {
      const el = e.target as Element | null;
      if (!el || typeof el.closest !== "function") return;
      if (el.closest("input, textarea, select, [contenteditable='true']")) {
        setVariant("text");
        return;
      }
      setVariant(
        el.closest("a, button, [role='button'], summary, label") ? "active" : "idle",
      );
    };

    const onDown = (e: PointerEvent) => {
      root.current?.classList.add("down");
      // The dot has to be on the press point even if the pointer arrived by
      // a route that never fired a move, such as a touch emulation.
      x = e.clientX;
      y = e.clientY;
      place(dot.current, x, y);
      schedule();
    };

    const onUp = () => {
      root.current?.classList.remove("down");
    };

    const onLeave = () => {
      if (root.current) root.current.style.opacity = "0";
    };

    const onEnter = () => {
      if (root.current) root.current.style.opacity = "1";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      html.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!live) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <div ref={root} className={`cursor-pos ${variant}`} style={{ opacity: 0 }}>
        {/* The trailing ring. Moved by script, scaled by CSS. */}
        <div ref={ring} className="cursor-ring">
          <div className="cursor-ring-scale">
            <svg viewBox="0 0 44 44" aria-hidden focusable="false">
              <circle className="cursor-ring-base" cx="22" cy="22" r="20" />
              <circle
                className="cursor-ring-arc"
                cx="22"
                cy="22"
                r="20"
                pathLength="100"
              />
            </svg>
          </div>
        </div>

        {/* The dot. Always exactly on the cursor. */}
        <div ref={dot} className="cursor-dot" />
      </div>
    </div>
  );
}
