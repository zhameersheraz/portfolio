import { TICKER } from "@/lib/config";

/**
 * The ticker band under the hero.
 *
 * One line of verified facts that never stops moving, the way a wire ticker
 * or a stadium ribbon does. It is not a set of cards and not a list: the
 * point is that the page has something alive in it between the hero and the
 * first section, and that everything in it is a number a visitor can check
 * further down the page.
 *
 * The track holds two identical copies of the list and slides by half its own
 * width, so the second copy lands exactly where the first one started and the
 * loop has no seam. The second copy is hidden from assistive technology, and
 * the same text is offered once as a plain sentence above it, because a
 * screen reader should not have to hear a moving strip or read the list twice.
 *
 * Pure CSS. There is no script here, no measurement, and nothing to hydrate:
 * the band renders the same on the server and in the browser. Hovering pauses
 * it so a line can be read, and the reduced-motion rules in globals.css stop
 * the track and let the band scroll by hand instead.
 */
export function Ticker() {
  return (
    <section aria-label="Highlights" className="ticker">
      <p className="sr-only">{TICKER.join(". ")}.</p>
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul className="ticker-list" key={copy}>
            {TICKER.map((item) => (
              <li className="ticker-item" key={item}>
                <span>{item}</span>
                <span className="ticker-mark" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
