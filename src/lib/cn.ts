/** Stands in for shadcn's cn(). Race pages have no Tailwind, so no class merging is needed. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
