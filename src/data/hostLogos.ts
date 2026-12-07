/**
 * Host unit logos (VSB, IIEC, V-TBIF). Removed from the hero in pass 5 at the owner's request
 * and kept here, unchanged, for a future placement (DESIGN.md §5.3). Files live in public/assets/logos/.
 */
export interface HostLogo {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Height classes used in the hero, kept for reference. */
  className: string;
}

export const HOST_LOGOS: HostLogo[] = [
  {
    id: 'vsb',
    src: '/assets/logos/vsb-hero-logo.png',
    alt: 'VIT-AP School of Business (VSB)',
    width: 122,
    height: 36,
    className: 'h-6 sm:h-8 w-auto',
  },
  {
    id: 'iiec',
    src: '/assets/logos/iiec-hero-logo.png',
    alt: 'IIEC, Innovation, Incubation and Entrepreneurship Cell',
    width: 107,
    height: 40,
    className: 'h-6 sm:h-8 w-auto',
  },
  {
    id: 'vtbif',
    src: '/assets/logos/vtbif-hero-logo.png',
    alt: 'V-TBIF',
    width: 64,
    height: 48,
    className: 'h-7 sm:h-9 w-auto',
  },
];
