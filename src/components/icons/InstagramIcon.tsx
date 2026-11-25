import type { SVGProps } from 'react';

/**
 * Instagram glyph.
 *
 * lucide-react 1.x removed brand icons, and dropping a filled third-party logo
 * into a footer that is otherwise stroke-only would look pasted on. This is the
 * same geometry lucide used to ship, drawn as strokes so it inherits
 * `currentColor` and sits correctly beside the other contact icons.
 *
 * Decorative by default: every usage is next to a text link, so the label the
 * screen reader needs is the link text, not the shape.
 */
export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
