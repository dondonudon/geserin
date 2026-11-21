/** Tiny class-name joiner. Keeps conditional Tailwind strings readable. */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}
