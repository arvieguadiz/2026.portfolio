export type GalleryItem = {
  id: number;
  title: string;
  category: string;
  location: string;
  image: string;
  size: 'large' | 'small';
};

const gallery: GalleryItem[] = [
  {
    id: 1,
    title: 'Where the Mountains Breathe',
    category: 'Nature & Landscape',
    location: 'Dolomites, Italy',
    image:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85',
    size: 'large',
  },
  {
    id: 2,
    title: 'Quiet Corners',
    category: 'Architecture',
    location: 'Kyoto, Japan',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
  },
  {
    id: 3,
    title: 'Between the Streets',
    category: 'Street Photography',
    location: 'Tokyo, Japan',
    image:
      'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
  },
  {
    id: 4,
    title: 'A Different Perspective',
    category: 'Travel',
    location: 'Bali, Indonesia',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=85',
    size: 'large',
  },
  {
    id: 5,
    title: 'Into the Wild',
    category: 'Wildlife',
    location: 'African Savannah',
    image:
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
  },
  {
    id: 6,
    title: "Nature's Details",
    category: 'Nature',
    location: 'A quiet garden',
    image:
      'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
  },
];

export default gallery;
