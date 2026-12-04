export type PhotographSettings = {
  iso?: number;
  aperture?: string;
  shutterSpeed?: string;
  focalLength?: string;
};

export type GalleryItem = {
  id: number;
  title: string;
  category: string;
  location: string;
  image: string;
  size: 'large' | 'small';

  // Photograph story
  description?: string;
  dateTaken?: string;

  // Camera information
  camera?: string;
  lens?: string;

  // Exposure settings
  settings?: PhotographSettings;
};

// Default camera used for personal photographs
export const defaultCamera = 'Sony α6400';

// Your available camera lenses
export const cameraLenses = [
  'Sigma 56mm f/1.4 DC DN Contemporary',
  'Sony E PZ 18–105mm f/4 G OSS',
  'Sony E PZ 16–50mm f/3.5–5.6 OSS',
] as const;

// Format exposure settings consistently for display
export function formatAperture(aperture: string): string {
  return aperture.startsWith('f/') ? aperture : `f/${aperture}`;
}

export function formatShutterSpeed(shutterSpeed: string): string {
  return shutterSpeed.endsWith('s') ? shutterSpeed : `${shutterSpeed}s`;
}

export function formatFocalLength(focalLength: string): string {
  return focalLength.endsWith('mm') ? focalLength : `${focalLength}mm`;
}

const gallery: GalleryItem[] = [
  {
    id: 1,
    title: 'Where the Mountains Breathe',
    category: 'Nature & Landscape',
    location: 'Dolomites, Italy',
    image:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85',
    size: 'large',
    description:
      'A quiet moment surrounded by mountains, where the stillness of nature becomes the story.',
  },
  {
    id: 2,
    title: 'Quiet Corners',
    category: 'Architecture',
    location: 'Kyoto, Japan',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
    description:
      'Finding beauty in the details, symmetry, and quiet character of traditional architecture.',
  },
  {
    id: 3,
    title: 'Between the Streets',
    category: 'Street Photography',
    location: 'Tokyo, Japan',
    image:
      'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
    description:
      'An everyday glimpse of city life, where ordinary streets hold stories of their own.',
  },
  {
    id: 4,
    title: 'A Different Perspective',
    category: 'Travel',
    location: 'Bali, Indonesia',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=85',
    size: 'large',
    description:
      'A reminder that sometimes the best discoveries happen when we take a different path.',
  },
  {
    id: 5,
    title: 'Into the Wild',
    category: 'Wildlife',
    location: 'African Savannah',
    image:
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
    description:
      'A glimpse into the beauty and quiet presence of wildlife in its natural surroundings.',
  },
  {
    id: 6,
    title: "Nature's Details",
    category: 'Nature',
    location: 'A quiet garden',
    image:
      'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
    description:
      'Looking closer at the little details that make even the simplest moments beautiful.',
  },
  {
    id: 7,
    title: 'A Quiet Afternoon',
    category: 'Nature',
    location: 'Pangasinan, Philippines',
    image:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85',
    size: 'large',
    description: 'A peaceful afternoon captured in natural light.',
    dateTaken: 'December 2026',
    camera: defaultCamera,
    lens: cameraLenses[0],
    settings: {
      iso: 100,
      aperture: '1.4',
      shutterSpeed: '1/250',
      focalLength: '56',
    },
  },
];

export default gallery;
