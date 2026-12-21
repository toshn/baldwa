// The featured projects (one photo each), first in the Projects page gallery (PROJECT_PHOTOS below).
// PLACEHOLDER CONTENT: replace names, types, locations and text with real projects.
//
// image:  path to a real photo in /public/images (e.g. '/images/sunfold.jpg').

export type Project = {
  name: string;
  category: 'Residential' | 'Industrial' | 'Commercial' | 'Hospitality' | 'Healthcare';
  type: string;
  location: string;
  text: string;
  image: string | null;
};

export const projects: Project[] = [
  {
    name: 'Poolside Villa',
    category: 'Residential',
    type: 'Villa · Landscape & pool',
    location: '[Location]',
    text: 'A two-storey villa opening onto a lawn and a shaped pool, with a sunken lounge set into the water, a shaded cabana and sun loungers along the deck.',
    image: '/images/projects/poolside-villa.webp',
  },
  {
    name: 'Three-storey Residence',
    category: 'Residential',
    type: 'Family home · Exterior',
    location: '[Location]',
    text: 'Stepped volumes with deep overhangs, a stone-clad entrance, a perforated jaali screen and glass balconies on every floor, framed by a planted front garden.',
    image: '/images/projects/residence-exterior.webp',
  },
  {
    name: 'Arched Living Room',
    category: 'Residential',
    type: 'Interior · Living & dining',
    location: '[Location]',
    text: 'Curved seating around a sculpted timber table, arched openings and soft wall lighting, flowing into a dining area that opens to the terrace.',
    image: '/images/projects/living-dining.webp',
  },
  {
    name: 'Formal Dining Room',
    category: 'Residential',
    type: 'Interior · Dining',
    location: '[Location]',
    text: 'A long marble table under a brass chandelier, with carved relief panels on a sage wall, inlaid stone floors and a full-height timber cabinet.',
    image: '/images/projects/dining-room.webp',
  },
  {
    name: 'Classic Bedroom',
    category: 'Residential',
    type: 'Interior · Bedroom',
    location: '[Location]',
    text: 'A tufted bed with gilded detailing, carved timber doors and wardrobe, patterned floor tiles and a coffered ceiling with a brass chandelier.',
    image: '/images/projects/classic-bedroom.webp',
  },
  {
    name: 'Industrial Plant',
    category: 'Industrial',
    type: 'Industrial · Exterior & services',
    location: '[Location]',
    text: 'A steel-clad production hall on a concrete plinth, with covered loading bays and an open services yard: scrubbers, a cooling tower and colour-coded pipework laid out for easy maintenance.',
    image: '/images/projects/industrial-plant.webp',
  },
];

// ---------- Projects page gallery (redesign, 2026-11-27, after the client's "ALL PROJECTS" reference) ----------
// The photos shown in the masonry on /projects, in this order (the grid fills column by column). Each featured project's photo,
// then the studio's other renders. `label` shows on hover; `category` drives the filters. Add photos here as the client sends them.
import { GALLERY_PHOTOS } from './gallery';
export type GalleryPhoto = { src: string; alt: string; label: string; category: Project['category']; w?: number; h?: number; colBreak?: string }; // colBreak: see MasonryItem // w, h: pixel size, so lazy images keep their place

export const PROJECT_PHOTOS: GalleryPhoto[] = [
  ...projects.filter((p) => p.image).map((p) => ({ src: p.image!, alt: `${p.name}: ${p.type}`, label: p.name, category: p.category })),
  { src: '/images/projects/living-room-terracotta.webp', alt: 'Living room with terracotta sofas, a round timber coffee table, a woven rug and a sculpted wall panel', label: 'Living room', category: 'Residential' },
  // client, 2026-12-19 (pasted in chat): first in the Commercial filter, so keep them ahead of every other Commercial photo
  { src: '/images/projects/gallery/virtual-binz-interior-01.webp', alt: 'Office cabin with a sage green wall unit, a palm leaf mural, lit display shelves, tan leather sofas and a timber desk', label: 'Virtual Binz Interior', category: 'Commercial' },
  { src: '/images/projects/gallery/virtual-binz-interior-02.webp', alt: 'Office cabin with a framed leaf mural behind a timber desk, lit shelving and a grey tiled wall with glowing metal screens', label: 'Virtual Binz Interior', category: 'Commercial' },
  { src: '/images/projects/grocery-store.webp', alt: 'Grocery store interior with arched timber shelving bays, glass-front fridges and a timber counter', label: 'Grocery store', category: 'Commercial' },
  { src: '/images/projects/study-curved-timber.webp', alt: 'Study and lounge with curved timber wall panels, open display shelves, rounded armchairs and a desk by the door', label: 'Study and lounge', category: 'Residential' },
  { src: '/images/projects/bedroom-mural-wall.webp', alt: 'Bedroom with a botanical mural wall framed in carved white panels, a TV unit, wall lanterns and a patterned rug', label: 'Bedroom', category: 'Residential' },
  { src: '/images/projects/arched-villa-dusk.webp', alt: 'Cream villa at dusk with arched windows, a carved timber door and a columned rotunda lounge', label: 'Arched villa', category: 'Residential' },
  { src: '/images/realwork/bedroom-interior-render.webp', alt: 'Bedroom with a palm mural in an arched niche between fluted pilasters, a framed TV wall and a wing chair', label: 'Bedroom interior', category: 'Residential' },
  // the client's folder "Selected Ones for Web" (2026-12-02): src/data/gallery.ts
  ...GALLERY_PHOTOS,
];
