export interface LogoEntry {
  src: string;
  alt: string;
  label: string;
  isSlotPlaceholder: boolean;
  needsLightBackdrop?: boolean;
}

export interface AssetLogos {
  vlaunchpad: LogoEntry;
  vitap: LogoEntry;
  vsb: LogoEntry;
  iiec: LogoEntry;
  vtbif: LogoEntry;
}

export interface ExternalLinksConfig {
  siteBaseUrl: string;
  registration: {
    isOpen: boolean;
    platformName: string;
    url: string | null;
    ctaLabel: string;
    closedLabel: string;
  };
  contact: {
    officialEmail: string;
    sponsorshipEmail: string;
    phoneDisplay: string;
    officeHours: string;
  };
  social: Array<{
    id: string;
    label: string;
    url: string | null;
    handle: string;
  }>;
  logos: AssetLogos;
}

export const LINKS_CONFIG: ExternalLinksConfig = {
  siteBaseUrl:
    import.meta.env.VITE_SITE_URL?.trim() ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://knowyourproducts.in'),
  registration: {
    isOpen: true,
    platformName: 'Official Registration & Team Portal',
    url: null,
    ctaLabel: 'Register Now',
    closedLabel: 'Registration Opening Soon',
  },
  contact: {
    officialEmail: 'vlaunchpad@vitap.ac.in',
    sponsorshipEmail: 'iiec@vitap.ac.in',
    phoneDisplay: 'To Be Announced (Official Desk Updating)',
    officeHours: 'Monday – Friday · 09:30 AM – 05:00 PM IST',
  },
  social: [
    { id: 'website', label: 'Official Portal', url: 'https://vlaunchpad.in', handle: 'vlaunchpad.in' },
    { id: 'university', label: 'VIT-AP University', url: 'https://vitap.ac.in', handle: 'vitap.ac.in' },
    { id: 'linkedin', label: 'LinkedIn', url: null, handle: 'To Be Announced' },
    { id: 'instagram', label: 'Instagram', url: null, handle: 'To Be Announced' },
    { id: 'youtube', label: 'YouTube', url: null, handle: 'To Be Announced' },
  ],
  logos: {
    vlaunchpad: {
      src: '/assets/logos/vlaunchpad-logo.jpg',
      alt: 'V-LaunchPad 2027 Official Logo',
      label: 'V-LaunchPad 2027',
      isSlotPlaceholder: false,
      needsLightBackdrop: false,
    },
    vitap: {
      src: '/assets/logos/vitap-logo.png',
      alt: 'VIT-AP University Official Seal',
      label: 'VIT-AP University',
      isSlotPlaceholder: false,
      needsLightBackdrop: true,
    },
    vsb: {
      src: '/assets/logos/vsb-logo.svg',
      alt: 'VIT-AP School of Business Official Logo',
      label: 'VIT-AP School of Business',
      isSlotPlaceholder: true,
      needsLightBackdrop: false,
    },
    iiec: {
      src: '/assets/logos/iiec-logo.jpg',
      alt: 'IIEC — Innovation, Incubation and Entrepreneurship Cell Official Logo',
      label: 'IIEC · VIT-AP',
      isSlotPlaceholder: false,
      needsLightBackdrop: false,
    },
    vtbif: {
      src: '/assets/logos/vtbif-logo.jpg',
      alt: 'V-TBIF — VIT-AP Technology Business Incubation Foundation Official Logo',
      label: 'V-TBIF · Innovation • Incubation • Entrepreneurship',
      isSlotPlaceholder: false,
      needsLightBackdrop: true,
    },
  },
};
