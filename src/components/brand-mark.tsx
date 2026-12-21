/**
 * The brand mark: a hexagon with a Z cut clean through it.
 *
 * The cut is one stroke, not three shapes. A Z drawn on top of a hexagon
 * leaves the corners as loose triangles; cutting the stroke out of the
 * hexagon leaves a single mark with a Z-shaped slot and a rim on every side.
 * The cut starts five units in from each edge rather than three: at the 24
 * and 28 pixel sizes the navbar and footer use, a three unit rim rounds away
 * to nothing and the Z looks like it broke out of the hexagon, while five
 * units survives and the mark stays a Z inside a hexagon at 16 pixels too.
 *
 * Inlined rather than loaded as a file so the fill can be currentColor. An
 * SVG loaded through <img> cannot inherit the page colour, so a themed mark
 * has to live in the DOM. The cut is a real hole, so whatever is behind the
 * mark shows through it and the Z reads on any surface.
 *
 * The colour comes from the element's own text colour. The site's accent is
 * cyan in the dark theme and near-black in the light theme, because the light
 * theme is monochrome end to end. One component, both themes, no duplicate
 * assets.
 *
 * The mask needs an id, and the mark is rendered in both the navbar and the
 * footer. Duplicate ids are invalid markup even when the masks are identical,
 * so each call site passes its own.
 *
 * The favicon is a separate file with a fixed colour, since a favicon has no
 * page context to inherit from.
 */
export function BrandMark({
  className,
  id = "brandHexZ",
}: {
  className?: string;
  id?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
      focusable="false"
      className={className}
    >
      <defs>
        <mask id={id}>
          <rect width="64" height="64" fill="#fff" />
          <path
            d="M11 21 H53 L11 43 H53"
            fill="none"
            stroke="#000"
            strokeWidth="8"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
        </mask>
      </defs>
      <path
        d="M32 3 L58 18 L58 46 L32 61 L6 46 L6 18 Z"
        fill="currentColor"
        mask={`url(#${id})`}
      />
    </svg>
  );
}
