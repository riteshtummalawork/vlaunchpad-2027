/**
 * The nine photos that roll behind the homepage hero (DESIGN.md §5.3), three per column.
 *
 * PLACEHOLDERS: every slot shows a different crop of the campus photo until the real
 * pictures arrive. To swap one in, put the file in public/assets/hero/ and change that
 * slot's `src` (and `position` if the subject isn't centred). Order is column by column:
 * slots 1–3 are the left column, 4–6 the middle, 7–9 the right.
 */
export interface HeroImage {
  id: string;
  src: string;
  /** CSS object-position, so a shared placeholder shows a different part of the photo. */
  position: string;
}

const CAMPUS = '/assets/graphics/vitap-campus.jpg';

export const HERO_IMAGES: HeroImage[] = [
  { id: 'hero-1', src: CAMPUS, position: '8% 70%' },
  { id: 'hero-2', src: CAMPUS, position: '40% 20%' },
  { id: 'hero-3', src: CAMPUS, position: '90% 85%' },
  { id: 'hero-4', src: CAMPUS, position: '55% 60%' },
  { id: 'hero-5', src: CAMPUS, position: '20% 40%' },
  { id: 'hero-6', src: CAMPUS, position: '75% 30%' },
  { id: 'hero-7', src: CAMPUS, position: '100% 55%' },
  { id: 'hero-8', src: CAMPUS, position: '30% 90%' },
  { id: 'hero-9', src: CAMPUS, position: '65% 10%' },
];
