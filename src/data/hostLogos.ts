/**
 * Host unit logos (VSB, IIEC, V-TBIF), shown in full colour in the strip under the hero
 * (HostStrip.tsx, DESIGN.md §5.3). Files live in public/assets/logos/.
 */
export interface HostLogo {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Logo height in the host strip: phone / sm / lg. */
  className: string;
}

export const HOST_LOGOS: HostLogo[] = [
  {
    id: 'vsb',
    src: '/assets/logos/vsb-hero-logo.png',
    alt: 'VIT-AP School of Business (VSB)',
    width: 122,
    height: 36,
    className: 'h-6 w-auto sm:h-8 lg:h-10',
  },
  {
    id: 'iiec',
    src: '/assets/logos/iiec-hero-logo.png',
    alt: 'IIEC, Innovation, Incubation and Entrepreneurship Cell',
    width: 107,
    height: 40,
    className: 'h-7 w-auto sm:h-9 lg:h-[46px]',
  },
  {
    id: 'vtbif',
    src: '/assets/logos/vtbif-hero-logo.png',
    alt: 'V-TBIF',
    width: 64,
    height: 48,
    className: 'h-[38px] w-auto sm:h-12 lg:h-[62px]',
  },
];
