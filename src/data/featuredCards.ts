// The homepage's Featured projects grid (WalkStory.tsx; client, 2026-12-05): six 16:9 cards, three across, two down.
// 1 Three-storey Residence: the house drawn from scratch in a loop (its floor plan in pen, the house sketched on it from the
// ground up, then the colour house; src/data/housePlan.ts, scripts/walk/house-sketch.py). 2 Farmhouse: the client's
// film, looping. 3 Interior: six interiors as an expanding-strip gallery (after the client's reference recording: one
// picture open wide, the others narrow rounded strips; the next one opens in turn, by itself).
// 4 PMC: the client's Virtual Binz film (site to finished building), looping. 5 Thailand Poshtel: since 2026-12-08 a film
// (plan, walls rising, furnished room by room, zoom out to the building; scripts/poshtel-reel/make_reel.py). 6 Industrial:
// the plant drawn from scratch like card 1 (client, 2026-12-07), from its
// site plan (src/data/plantPlan.ts) and its photo (scripts/walk/house-sketch.py plant).
// `drawn` cards: `poster` is the photo (the end of the drawing, and the still under reduced motion), `sketch` the prefix of
// the files made from it in public/images/walk/ (<sketch>-cut.webp, -shade.webp, -lines.json), `plan` the pen drawing.
import { PLAN as HOUSE_PLAN, type PlanItem } from './housePlan';
import { PLANT_PLAN } from './plantPlan';

export type FeaturedCard =
  | { key: string; area: string; name: string; kind: 'drawn'; poster: string; alt: string; sketch: string; plan: PlanItem[] }
  | { key: string; area: string; name: string; kind: 'film'; src: string; poster: string; alt: string; hideTop?: number }
  | { key: string; area: string; name: string; kind: 'strips'; images: { src: string; alt: string }[] };

// card 3's interiors (client, 2026-12-05; the Projects gallery's photos, 800 px copies from scripts/thumbs.py)
const G = '/images/w/800/projects/gallery';

export const FEATURED_CARDS: FeaturedCard[] = [
  { key: 'residence', area: 'c1', name: 'Three-storey Residence', kind: 'drawn', poster: '/images/projects/residence-exterior.webp',
    alt: 'A three-storey house with a jali screen and balconies, drawn from its plan to the finished house', sketch: 'house', plan: HOUSE_PLAN },
  // (client, 2026-12-17) the client's 1217.webm walkthrough, played 1.7x faster (1.2x first, "too slow" next to the other
  // films), named Farmhouse (was Poolside Villa): 1280 x 720 30 fps H.264, ~4.7 Mbit/s, no sound; the poster is its first frame
  { key: 'villa', area: 'c2', name: 'Farmhouse', kind: 'film', src: '/videos/projects/farmhouse.mp4',
    poster: '/images/projects/farmhouse-film.webp', alt: 'Farmhouse: the gate, the pool with its fire bowls, the house from above and the garden path' },
  { key: 'interior', area: 'c3', name: 'Interior', kind: 'strips', images: [
    { src: `${G}/living-room-02.webp`, alt: 'Living room with cream sofas, a jali panel and gold screens' },
    { src: `${G}/master-bedroom-03.webp`, alt: 'Bedroom with an arched fluted headboard wall and botanical murals' },
    { src: `${G}/dining-room-03.webp`, alt: 'Dining room with panelled walls and an arched glass partition' },
    { src: `${G}/kitchen-01.webp`, alt: 'Kitchen with fluted timber cabinets and a white worktop' },
    { src: `${G}/dressing-room-03.webp`, alt: 'Dressing table with a round mirror and gold shelving' },
    { src: `${G}/living-room-06.webp`, alt: 'Lounge with a row of gold oval screens over a carved console' },
  ] },
  { key: 'pmc', area: 'c4', name: 'Corporate Space', kind: 'film', src: '/videos/projects/virtual-binz-pmc.webm',
    poster: '/images/projects/virtual-binz-pmc.webp', alt: 'Virtual Binz: from the slab pour on site to the finished building',
    // the client's file as supplied (only its sound dropped, no re-encode: 4.5 Mbit/s, so it streams without stalling); its
    // VEED watermark (rows 30-101 of 1080) is kept out of the card by enlarging the film from its foot (hideTop)
    hideTop: 112 / 1080 },
  // (client, 2026-12-08: the reel brief) plan -> walls rise -> furnished room by room -> zoom out -> the finished building;
  // scripts/poshtel-reel/make_reel.py.
  { key: 'poshtel', area: 'c5', name: 'Thailand Poshtel', kind: 'film', src: '/videos/projects/thailand-poshtel.mp4',
    poster: '/images/projects/thailand-poshtel-film.webp',
    alt: 'Thailand Poshtel: white walls rising as the camera settles into a 3D view, then furnished room by room, then the finished corner building' },
  { key: 'industrial', area: 'c6', name: 'Industrial', kind: 'drawn', poster: '/images/projects/industrial-plant.webp',
    alt: 'An industrial plant with its equipment yard and chimney, drawn from its site plan to the finished building', sketch: 'plant', plan: PLANT_PLAN },
];
