export interface FaqItem {
  id: string;
  category: 'General' | 'Eligibility & Teams' | 'Competition & Tracks' | 'Logistics & Prizes';
  question: string;
  answer: string;
}

export const FAQS_CONFIG: {
  categories: Array<'All' | FaqItem['category']>;
  items: FaqItem[];
} = {
  categories: ['All', 'General', 'Eligibility & Teams', 'Competition & Tracks', 'Logistics & Prizes'],
  items: [
    {
      id: 'faq-what',
      category: 'General',
      question: 'What is V-LaunchPad 2027?',
      answer:
        'V-LaunchPad 2027 is the 6th Edition of VIT-AP University’s flagship national-level entrepreneurship summit and startup pitching competition, jointly organised by the VIT-AP School of Business (VSB) and the Innovation, Incubation and Entrepreneurship Cell (IIEC).',
    },
    {
      id: 'faq-when',
      category: 'General',
      question: 'When and where will the 6th Edition take place?',
      answer:
        'The event will be hosted at VIT-AP University Campus in Amaravati, Andhra Pradesh. Official 2027 summit dates and milestone deadlines will be announced shortly on the Schedule page.',
    },
    {
      id: 'faq-who',
      category: 'Eligibility & Teams',
      question: 'Who is eligible to participate in V-LaunchPad 2027?',
      answer:
        'V-LaunchPad welcomes undergraduate and postgraduate students from recognised institutions across India as well as recent graduates with early-stage ventures. Exact team-size limits and venture age caps will be confirmed in the official 2027 rulebook.',
    },
    {
      id: 'faq-fee',
      category: 'Eligibility & Teams',
      question: 'Is there a registration fee?',
      answer:
        'Registration fee details for the 2027 edition are pending official confirmation. Notably, the previous edition featured zero registration fee for participating teams.',
    },
    {
      id: 'faq-tracks',
      category: 'Competition & Tracks',
      question: 'What startup domains or tracks are supported?',
      answer:
        'Submissions align with five core tracks: Sustainable & Social Impact, HealthTech & Bio-Innovation, AgriTech & Food Security, Industry 4.0 & Deep Tech, and Consumer Tech & Media.',
    },
    {
      id: 'faq-stage',
      category: 'Competition & Tracks',
      question: 'Do we need a working prototype to apply?',
      answer:
        'Teams can apply from ideation through early commercial stage. However, shortlisted finalists typically benefit significantly from demonstrating a functional prototype or validated proof-of-concept during Stage 05 Final Pitching.',
    },
    {
      id: 'faq-prizes',
      category: 'Logistics & Prizes',
      question: 'What do winners and finalists receive?',
      answer:
        'Finalists receive mentorship clinics, investor and jury feedback, national recognition, and consideration for cash awards and incubation pathways, subject to official 2027 prize announcements.',
    },
    {
      id: 'faq-contact',
      category: 'Logistics & Prizes',
      question: 'How can institutions or sponsors partner with V-LaunchPad 2027?',
      answer:
        'Organisations interested in sponsorship, mentorship, or ecosystem partnerships can reach the organising desk via the Contact page or at vlaunchpad@vitap.ac.in / iiec@vitap.ac.in.',
    },
  ],
};
