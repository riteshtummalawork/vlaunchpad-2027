export interface SponsorEntry {
  id: string;
  name: string;
  category: 'Title Partner' | 'Platinum Sponsor' | 'Ecosystem Partner' | 'Incubation Partner' | 'Community Partner';
  logoSrc: string | null;
  websiteUrl: string | null;
  announced: boolean;
}

export const SPONSORS_CONFIG: {
  isAnnounced: boolean;
  sponsorshipDeckAvailable: boolean;
  sponsorshipEmail: string;
  categories: Array<SponsorEntry['category']>;
  sponsors: SponsorEntry[];
} = {
  isAnnounced: false,
  sponsorshipDeckAvailable: false,
  sponsorshipEmail: 'iiec@vitap.ac.in',
  categories: [
    'Title Partner',
    'Platinum Sponsor',
    'Ecosystem Partner',
    'Incubation Partner',
    'Community Partner',
  ],
  sponsors: [
    {
      id: 'sp-title',
      name: 'Title Partner — To Be Announced',
      category: 'Title Partner',
      logoSrc: null,
      websiteUrl: null,
      announced: false,
    },
    {
      id: 'sp-platinum',
      name: 'Platinum Sponsor — To Be Announced',
      category: 'Platinum Sponsor',
      logoSrc: null,
      websiteUrl: null,
      announced: false,
    },
    {
      id: 'sp-eco',
      name: 'Ecosystem Partner — V-TBIF (VIT-AP TBI Foundation)',
      category: 'Ecosystem Partner',
      logoSrc: null,
      websiteUrl: 'https://vitap.ac.in',
      announced: true,
    },
    {
      id: 'sp-inc',
      name: 'Incubation Partner — VIT-AP IIEC',
      category: 'Incubation Partner',
      logoSrc: null,
      websiteUrl: 'https://vitap.ac.in',
      announced: true,
    },
  ],
};
