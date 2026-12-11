/** How each case study looks as a tile, on the homepage and the Work page.
 *  The phone screens sit on a colour field; Hybrid Explorer is a photograph,
 *  so it runs full bleed; Help Center draws its flow. */
export type CaseLook = {
  kind: 'screen' | 'photo' | 'flow' | 'game';
  tone: 't-olive' | 't-sky' | 't-photo' | 't-navy';
  img?: string;
  alt?: string;
  /** Shorter title for the tile, when the full one is long. */
  short?: string;
};

export const caseLook: Record<string, CaseLook> = {
  'warranty-claims-process-optimization': {
    kind: 'screen', tone: 't-olive', short: 'Warranty Claims',
    img: '/images/home/warranty-screen.webp', alt: "On's warranty claim form on a phone",
  },
  'help-center-improvements': { kind: 'flow', tone: 't-sky', short: 'Help Center' },
  'hidden-side-of-twint': { kind: 'game', tone: 't-navy', alt: 'The hidden TWINT game on a phone, playing level 1' },
  'hybrid-explorer': {
    kind: 'photo', tone: 't-photo',
    img: '/images/projects/hybrid1.webp', alt: 'A shoe on the Hybrid Explorer table in an On store',
  },
};

/** The Help Center flow in a few words, so it fits a tile. */
export const helpTileFlow = [
  [{ label: 'A question' }],
  [{ label: 'Suggested search', kind: 'check' as const }, { label: 'Top answers', kind: 'check' as const }],
  [{ label: 'Answer found' }, { label: 'Ticket', kind: 'removed' as const, tag: 'Less' }],
];
