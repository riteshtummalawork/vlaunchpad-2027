export interface GalleryItem {
  id: string;
  edition: 'Edition 1' | 'Edition 2' | 'Edition 3' | 'Edition 4' | 'Edition 5' | 'Edition 6 (2027)';
  category: 'Keynotes' | 'Pitching' | 'Prototypes' | 'Awards' | 'Campus & Community' | 'Official Graphics';
  mediaType: 'image' | 'video';
  src: string;
  webpSrc?: string;
  posterSrc?: string;
  title: string;
  caption: string;
  aspect: 'landscape' | 'portrait' | 'square';
  isPlaceholder?: boolean;
}

export const GALLERY_EDITIONS = [
  'All',
  'Edition 5',
  'Edition 4',
  'Edition 3',
  'Edition 2',
  'Edition 1',
  'Edition 6 (2027)',
] as const;

export const GALLERY_CATEGORIES = [
  'All',
  'Keynotes',
  'Pitching',
  'Prototypes',
  'Awards',
  'Campus & Community',
  'Official Graphics',
] as const;

/**
 * To upload your event gallery photographs later:
 * 1. Save files into public/assets/gallery/ (e.g. image-1.jpg, image-2.jpg, image-3.jpg...).
 * 2. Update each item's `src`, `title`, `caption`, `edition`, and `category` below.
 */
export const GALLERY_CONFIG: {
  awaitingOfficialPhotos: boolean;
  notice: string;
  items: GalleryItem[];
} = {
  awaitingOfficialPhotos: true,
  notice:
    'Gallery slots Image 1–Image 6 are ready for your official event photographs. Upload your photos into public/assets/gallery/ and update the filenames in src/data/gallery.ts.',
  items: [
    {
      id: 'image-1',
      edition: 'Edition 5',
      category: 'Pitching',
      mediaType: 'image',
      src: '/assets/gallery/image-1.svg',
      title: 'Image 1',
      caption: 'Slot 1 — Ready for official event photograph (public/assets/gallery/image-1.jpg).',
      aspect: 'landscape',
      isPlaceholder: true,
    },
    {
      id: 'image-2',
      edition: 'Edition 5',
      category: 'Keynotes',
      mediaType: 'image',
      src: '/assets/gallery/image-2.svg',
      title: 'Image 2',
      caption: 'Slot 2 — Ready for official event photograph (public/assets/gallery/image-2.jpg).',
      aspect: 'landscape',
      isPlaceholder: true,
    },
    {
      id: 'image-3',
      edition: 'Edition 4',
      category: 'Prototypes',
      mediaType: 'image',
      src: '/assets/gallery/image-3.svg',
      title: 'Image 3',
      caption: 'Slot 3 — Ready for official event photograph (public/assets/gallery/image-3.jpg).',
      aspect: 'landscape',
      isPlaceholder: true,
    },
    {
      id: 'image-4',
      edition: 'Edition 3',
      category: 'Awards',
      mediaType: 'image',
      src: '/assets/gallery/image-4.svg',
      title: 'Image 4',
      caption: 'Slot 4 — Ready for official event photograph (public/assets/gallery/image-4.jpg).',
      aspect: 'landscape',
      isPlaceholder: true,
    },
    {
      id: 'image-5',
      edition: 'Edition 2',
      category: 'Campus & Community',
      mediaType: 'image',
      src: '/assets/gallery/image-5.svg',
      title: 'Image 5',
      caption: 'Slot 5 — Ready for official event photograph (public/assets/gallery/image-5.jpg).',
      aspect: 'landscape',
      isPlaceholder: true,
    },
    {
      id: 'image-6',
      edition: 'Edition 1',
      category: 'Official Graphics',
      mediaType: 'image',
      src: '/assets/gallery/image-6.svg',
      title: 'Image 6',
      caption: 'Slot 6 — Ready for official event photograph (public/assets/gallery/image-6.jpg).',
      aspect: 'landscape',
      isPlaceholder: true,
    },
  ],
};
