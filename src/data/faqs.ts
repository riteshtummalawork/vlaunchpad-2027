export interface FaqItem {
  id: string;
  category: 'All' | 'General' | 'Eligibility & Teams' | 'Competition & Tracks' | 'Logistics & Prizes';
  question: string;
  answer: string;
}

export const FAQS_CONFIG: {
  categories: Array<'All' | 'General' | 'Eligibility & Teams' | 'Competition & Tracks' | 'Logistics & Prizes'>;
  items: FaqItem[];
} = {
  categories: ['All', 'General', 'Eligibility & Teams', 'Competition & Tracks', 'Logistics & Prizes'],
  items: [
    {
      id: 'faq-what',
      category: 'General',
      question: 'What is V-LaunchPad 2027?',
      answer:
        'V-LaunchPad 2027 (6th Edition) is the two-day flagship innovation and startup pitching event of VIT-AP University, hosted by VIT-AP School of Business (VSB), IIEC, and V-TBIF on March 18–19, 2027.',
    },
    {
      id: 'faq-when',
      category: 'General',
      question: 'What are the key dates for registration, master classes, and the Finale?',
      answer:
        'Registrations close on January 9, 2027. Master Class I runs on January 16, pitch decks are due January 23, Round 1 shortlisting (80 teams) is on February 6, Master Class II is on February 13, virtual final shortlisting is on February 20, finalists are notified on February 24, and the Grand Finale takes place on March 18–19, 2027 at VIT-AP University.',
    },
    {
      id: 'faq-who',
      category: 'Eligibility & Teams',
      question: 'Who is eligible to participate and what is the team size limit?',
      answer:
        'V-LaunchPad 2027 is open to all students across India who have a unique business plan and/or are in the ideation stage with innovative ideas. Each team may comprise up to 5 members.',
    },
    {
      id: 'faq-fee',
      category: 'Eligibility & Teams',
      question: 'What is the registration fee structure?',
      answer:
        'There is zero registration fee for initial proposal submissions. Teams shortlisted for the Finale at VIT-AP University pay: Rs. 1,000 + GST for the Ideation Event, or Rs. 2,000 + GST for Prototype Display + Competition. Non-competition Industry Stalls are Rs. 5,000 + GST.',
    },
    {
      id: 'faq-tracks',
      category: 'Competition & Tracks',
      question: 'What themes are open for V-LaunchPad 2027?',
      answer:
        'Five themes are featured with six sub-themes each: Sustainable & Social Impact, HealthTech & Bio-Innovation, AgriTech & Food Security, Industry 4.0 and Deep Tech, and Consumer Tech, Media & Services Economy.',
    },
    {
      id: 'faq-shortlist',
      category: 'Competition & Tracks',
      question: 'How does shortlisting and Finale evaluation work?',
      answer:
        'Round 1 shortlisting (Top 80 teams) is conducted by entrepreneurship faculty trained by the Wadhwani Foundation. Virtual final shortlisting by external jury across the 5 tracks selects Top 40 Ideation teams (8 per track) and 20 Start-up Pitching & Expo teams. On March 18, prototypes are showcased in SAC Building while jury pitches run in IIEC and AB1 Board Room.',
    },
    {
      id: 'faq-prizes',
      category: 'Logistics & Prizes',
      question: 'What are the proposed cash prizes and internal seed grants?',
      answer:
        'Start-up Pitching offers Rs. 1,00,000 (Winner), Rs. 75,000 (First Runner-Up), and two consolation prizes of Rs. 10,000 each. Ideation offers Rs. 30,000 (Winner), Rs. 20,000 (First Runner-Up), and Rs. 10,000 (Second Runner-Up). Additionally, the top 10 shortlisted internal teams are encouraged to apply for the V-Launch Internal Seed Grant Scheme, and VCs/angels are encouraged to offer seed support.',
    },
    {
      id: 'faq-travel',
      category: 'Logistics & Prizes',
      question: 'Are travel reimbursement and accommodation provided for Finale participants?',
      answer:
        'Yes. External Finale participants receive Bus or 3-Tier AC train travel reimbursement and hostel accommodation in VIT-AP University hostels. Shortlisted local teams from Vijayawada, Guntur, or Tenali may avail the university bus facility on the event days.',
    },
  ],
};
