import * as L from 'lucide-static';
import * as SI from 'simple-icons';

export type LucideName = keyof typeof L;

/** Lucide icon as an inline SVG string (stroke uses currentColor). */
export function lucide(name: LucideName): string {
  return (L as unknown as Record<string, string>)[name] ?? '';
}

// Marks that simple-icons no longer ships, drawn by hand in a 24px box.
const custom: Record<string, { title: string; hex: string; svg: string }> = {
  aws: {
    title: 'AWS',
    hex: 'FF9900',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><text x="12" y="13" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="10">aws</text><path d="M3.5 16.2c4.9 3 12.1 3 17 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M18.2 14.9l2.6 1.1-1 2.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  linkedin: {
    title: 'LinkedIn',
    hex: '0A66C2',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.5" cy="5.5" r="2"/><rect x="3.8" y="9" width="3.4" height="11.5" rx=".6"/><path d="M10 9h3.2v1.6c.6-1 1.9-1.9 3.6-1.9 2.7 0 4.2 1.7 4.2 4.8v7h-3.4v-6.3c0-1.5-.6-2.4-1.9-2.4-1.4 0-2.3 1-2.3 2.6v6.1H10z"/></svg>',
  },
  vscode: {
    title: 'VS Code',
    hex: '007ACC',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.3 2.2 21 4v16l-3.7 1.8L8.6 13.9l-4.4 3.4L2.5 16.4V7.6l1.7-.9 4.4 3.4zm0 5.3L12.2 12l5.1 4.5z"/></svg>',
  },
  // Codex has no mark in simple-icons: a plain terminal-prompt glyph stands in.
  codex: {
    title: 'Codex',
    hex: '10A37F',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="3.5" width="19" height="17" rx="4"/><path d="m7 9.5 3 2.5-3 2.5M12.5 15h4.5"/></svg>',
  },
};

export interface Brand {
  title: string;
  hex: string;
  svg: string;
}

/** Brand logo: simple-icons slug (e.g. "go") or one of the custom marks above. */
export function brand(slug: string): Brand {
  if (custom[slug]) return custom[slug];
  const key = 'si' + slug.charAt(0).toUpperCase() + slug.slice(1);
  const icon = (SI as unknown as Record<string, { title: string; hex: string; path: string }>)[key];
  if (!icon) throw new Error(`Unknown brand icon: ${slug}`);
  return {
    title: icon.title,
    hex: icon.hex,
    svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${icon.path}"/></svg>`,
  };
}
