/**
 * The brand mark: a solid hexagon with the Z knocked out of it.
 *
 * Inlined rather than loaded as a file so the fill can be currentColor. An
 * SVG loaded through <img> cannot inherit the page colour, so a themed mark
 * has to live in the DOM. The knockout is a real hole, so whatever is behind
 * the mark shows through it and the Z reads on any surface.
 *
 * The colour comes from the element's own text colour. The site's accent is
 * cyan in the dark theme and near-black in the light theme, because the light
 * theme is monochrome end to end. One component, both themes, no duplicate
 * assets.
 *
 * The favicon is a separate file with a fixed colour, since a favicon has no
 * page context to inherit from.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
      focusable="false"
      className={className}
    >
      <defs>
        <mask id="brandHexZ">
          <rect width="64" height="64" fill="#fff" />
          <path
            d="M18 22 H46 L18 42 H46"
            stroke="#000"
            strokeWidth="7"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </mask>
      </defs>
      <path
        d="M32 3 L58 18 L58 46 L32 61 L6 46 L6 18 Z"
        fill="currentColor"
        mask="url(#brandHexZ)"
      />
    </svg>
  );
}
