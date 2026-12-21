// Site copy and SEO, taken from the client's SEO brief ("Baldwa project.pdf", 2026-11-17).
// Keep wording as supplied; only obvious typos were corrected ("Form early" -> "From early", "Why I hire" -> "Why should I hire").

export const BRAND = {
  name: 'Baldwa & Associates',
  long: 'Baldwa and Associates',
  city: 'Udaipur',
  region: 'Rajasthan',
  country: 'India',
  summary: 'A cross-functional architecture and design organisation based in Udaipur, Rajasthan.', // About page only
  // Udaipur and Rajasthan are shown only on the About page (client, 2026-12-02); everywhere else visible copy leaves the
  // place out. The SEO titles, descriptions, keywords and structured data still name it.
  // footer line (client, 2026-12-08: minimal, simple, premium; replaced "A cross-functional architecture and design organisation.")
  tagline: 'Thoughtful spaces, from first sketch to final handover.',
};

// Contact details (client, 2026-12-10, as supplied; the address is shown without the city, as the client wrote it, in line
// with the place-names rule above; the map link opens the studio's Google listing, client 2026-12-17).
export const CONTACT = {
  phone: '090011 11009',
  tel: '+919001111009',
  // chat number and e-mail (client, 2026-12-16, as supplied: "In chatbot contact no. 9875873737"); the chat opens WhatsApp
  chat: { label: '98758 73737', href: 'https://wa.me/919875873737' },
  email: 'info@baldwa.co.in',
  instagram: { href: 'https://www.instagram.com/baldwa_associates/', handle: '@baldwa_associates' },
  address: { lines: ['2nd Floor, Shyam Plaza,', '15 Hazareshwar Colony, near District Court'], street: '2nd Floor, Shyam Plaza, 15 Hazareshwar Colony, near District Court',
    // the studio's Google listing "Baldwa & Associates" (client, 2026-12-17, sent as a Google search for it; its place page gives
    // these coordinates); the Contact page map centres here. Before: 24.60104, 73.73058, from an Apple Maps link.
    coords: [24.5902971, 73.6950911] as [number, number],
    map: 'https://www.google.com/maps/place/Baldwa+%26+Associates/@24.5902971,73.6950911,17z/data=!4m6!3m5!1s0x3967e5740ea825eb:0x5c33af3cf7134109!8m2!3d24.5902971!4d73.6950911!16s%2Fg%2F11f24w_g6l' },
};
// footer credit (client, 2026-12-10)
export const CREDIT = 'Designed by Brandskey Creative Studio';
export const CREDIT_URL = 'https://brandskey.in/'; // the credit links to the studio's site (client, 2026-12-10)

// ---------- Homepage ----------
export const HOME = {
  title: 'Architecture & Interior Design Company in Udaipur | Baldwa & Associates',
  description: 'Looking for architecture and interior design services in Udaipur? Baldwa & Associates offers architectural consultancy, BIM engineering and interior design solutions.',
  focusKeyword: 'Architecture firm in Udaipur',
  keywords: [
    'Architecture firm in Udaipur', 'Architects in Udaipur', 'Best architecture enterprise in Udaipur', 'Interior designers in Udaipur',
    'BIM engineering services', 'Architectural consultancy in Udaipur', 'Interior design company in Rajasthan', 'Building design consultants',
    'Professional architecture services', 'Project management consultants',
  ],
  h1: 'Architecture and interior design solutions', // "in Udaipur" removed from the hero on request (2026-11-26); SEO title and description keep it
  intro: [
    'At Baldwa and Associates, we believe every great space commences with a verified idea and converts meaningfully with the help of strategic design. As a cross-functional architecture and design organisation in Udaipur, we combine originality, practical accuracy and attention to detail to bring your vision to the real-world.',
    'Whether you are planning a new development from the ground up or renovating a present property, our team offers functional, aesthetically striking and well-planned spaces personalised to your precise requirements.',
  ],
  servicesH2: 'Our Professional services',
  why: {
    h2: 'Why Choose Baldwa and Associates?',
    points: [
      { title: 'Cross-functional expertise', text: 'All-in-one addition of architecture, engineering and interior design under one roof.' },
      { title: 'Creative and real-world design method', text: 'Every plan and material choice is personalised around your objectives, funds and timeline.' },
      { title: 'Precision and Quality', text: 'From initial 3D modelling to final implementation, we focus on long-lasting structural integrity and refined aesthetics.' },
    ],
  },
  thoughtful: {
    // homepage "Meet the founder": the statement is the founder's quote (ABOUT.founder.quote, client 2026-12-18, replacing
    // "Good design. Great execution. Serious commitment."), then this paragraph, the design philosophy (client, 2026-12-18,
    // as supplied, replacing the brief's "At Baldwa & Associates, we continue that model design extends beyond surface
    // aesthetics. ..."). About slide 1's quote "Creating Thoughtful Spaces Through Design" also gave way to the founder's quote.
    text: 'We believe architecture goes beyond aesthetics. Every space must respond to the people who inhabit it, the purpose it serves and the value it creates over time.',
    support: 'By incorporating architecture planning, interior design and building information modelling (BIM) engineering, we distribute inclusive support across every phase of your project development.',
  },
};

// ---------- About ----------
export const ABOUT = {
  path: '/about',
  nav: 'About Us',
  title: 'About Baldwa and Associates | Architecture and Design Excellence in Udaipur',
  description: 'Baldwa and Associates is a cross-functional architecture and design practice in Udaipur, Rajasthan, uniting architecture, interior design, BIM engineering, PMC and 3D walkthroughs.',
  h1: 'About Baldwa and Associates – Architecture and Design Excellence',
  body: [
    'Baldwa and Associates is a cross-functional architecture and design practice enthusiastic to distributing creative and durable three-dimensional solutions. Headquartered in Udaipur, Rajasthan, our firm unites architectural expertise, interior design, advanced BIM engineering, project management consultancy (PMC) and immersive 3D project walkthroughs to achieve various residential, financial and established requirements.',
    'Our practice complements creative exploration with severe technical accuracy. Through this balanced approach, we advance environments that seamlessly combine structural functionality, aesthetic modification and practical implementation.',
    'We function on the value that every instruction warrants a custom-made strategy, wherein architectural design, visualisation and engineering disciplines attention to accomplishes measurable and meaningful results.',
  ],
  // body[0] is no longer shown (client, 2026-12-18: slide 1 shows the founder's bio in its place); body[1] and body[2] are
  // Our Approach's text.
  // Slide 1's line above the founder (client, 2026-12-18, "Established in Udaipur in 2015,." as supplied; About page only,
  // where place names may appear)
  established: 'Established in Udaipur in 2015',
  // Founder portrait supplied by the client (2026-11-24); name from the client (2026-12-02); role, degree, bio and quote
  // from the client (2026-12-18, as supplied; "Founder" before).
  founder: {
    name: 'Nishit Baldwa',
    role: 'Founder & Director',
    degree: 'B.Arch',
    bio: [
      'A graduate of Aayojan School of Architecture and Design, Nishit Baldwa founded Baldwa & Associates in 2015 with a vision to bridge the gap between architectural design and project execution.',
      "Drawing inspiration from his family's background in marble and real estate, he established an independent practice focused on purposeful design, functionality and precision in execution.",
      'Under his leadership, Baldwa & Associates has grown into a multidisciplinary practice with domestic and international project exposure, integrating architecture, engineering, interiors and digital construction technologies.',
    ],
    // shown in two parts: the second in gold (the gold accent the old quotes had)
    quote: ['To build not just what stands,', 'but what serves.'] as [string, string],
    // black and white portrait from the client (2026-12-02), shown as a framed photo on the About slide (founder.webp and the
    // cut-out made from it, founder-cutout.webp, are no longer used)
    image: { src: '/images/about/founder-portrait.webp', alt: 'Black and white portrait of Nishit Baldwa, founder of Baldwa and Associates, smiling in a checked blazer with arms folded, in front of a slat wall', width: 853, height: 1280 },
  },
  // About page slides (client, 2026-11-27, after "Recording 2026-11-27 165937.mp4"). Square brackets = placeholders until the
  // client gives the real figures, awards and publications (never invent them).
  // figures from the client (2026-12-10: only the first two kept; Sq ft designed and Team members taken off)
  stats: [
    { value: '150', sup: '+', label: ['Projects', 'delivered'] },
    { value: '10', sup: '+', label: ['Years', 'experience'] },
  ],
  // Slide 5, Our Approach (client, 2026-12-02, in place of Awards: no awards to show yet; swapped with The Journey): the second half of the About text (body[1],
  // body[2]; slide 1 has body[0]) beside two site photos; the founder's name sits under the second.
  approach: {
    title: 'Our Approach',
    photos: [
      { src: '/images/about/site-inspection.webp', alt: 'Pointing out the formwork props under a slab to a colleague on site', width: 591, height: 1280 },
      { src: '/images/about/founder-on-site.webp', alt: 'Nishit Baldwa in a hard hat and safety vest, looking up at a building under construction', width: 591, height: 1280, founder: true },
    ],
  },
  // From the brief's FAQ answer ("Our main studio is resided in Udaipur, Rajasthan, India and we implement architectural,
  // interior and BIM projects across Rajasthan and nationwide"). reachText: that answer as supplied, the Our Reach slide's line
  // (the FAQ itself leaves the place out since 2026-12-02).
  // (client, 2026-12-08: on the slide "Rajasthan" became "Nationwide" and "Nationwide" became "International")
  reachText: 'Our main studio is resided in Udaipur, Rajasthan, India and we implement architectural, interior and BIM projects nationwide and internationally.',
  reach: [
    { label: 'Studio', place: 'Udaipur' },
    { label: 'Projects', place: 'Nationwide' },
    { label: 'And', place: 'International' },
  ],
  // The Journey's photos (client, 2026-12-02, replacing three interiors), shown in black and white
  journey: [
    { src: '/images/about/team-group-site.webp', alt: 'Five members of the Baldwa team standing together on a construction site among column reinforcement', focus: '50% 60%' },
    { src: '/images/about/team-on-site.webp', alt: 'Two members of the team in hard hats smiling on a construction site behind column reinforcement', focus: '66% 45%' },
  ],

};

// ---------- Service pages ----------
// home: the short H3 copy shown on the homepage (only the three services the brief lists there).
export type Service = {
  slug: string; nav: string; keyword: string; title: string; description: string; h1: string; body: string;
  home?: { h3: string; text: string };
  image: { src: string; alt: string };
  more?: { src: string; alt: string }[]; // extra pictures for the Services page (the client will add more per service)
};

export const SERVICES: Service[] = [
  {
    slug: 'architecture', nav: 'Architecture', keyword: 'Architecture Firm in Udaipur',
    title: 'Premier Architecture Firm in Udaipur | Baldwa & Associates',
    description: 'As a recognised architecture firm in Udaipur, Baldwa and Associates delivers end-to-end architectural planning, theoretical growth and implementation oversight.',
    h1: 'Premier Architecture Firm',
    body: 'As a recognised architecture firm, Baldwa and Associates delivers end-to-end architectural planning, theoretical growth and implementation oversight. We design sustainable, structurally complete and visually compelling building personalised to the exclusive eco-friendly and cultural framework of each site. From early location analysis to final construction documentation, our architects ensure precision at every stage.',
    home: { h3: 'Architecture Design and Consultancy', text: 'End-to-end preparation, conceptual design and operational management for residential, financial and institutional projects.' },
    image: { src: '/images/projects/residence-exterior.webp', alt: 'Three-storey residence designed by Baldwa and Associates, with stepped volumes, a stone-clad entrance and a perforated jaali screen' },
  },
  {
    slug: 'interior-design', nav: 'Interior Design', keyword: 'Interior designers in Udaipur',
    title: 'Bespoke Interior Designers in Udaipur | Baldwa & Associates',
    description: 'Our team of interior designers in Udaipur crafts advanced, functional interiors for residences, corporate offices and hospitality spaces.',
    h1: 'Bespoke Interior Designers',
    body: 'Recognised among the important interior designers, our team crafts advanced, functional interiors for residences, corporate offices and hospitality spaces. We focus on three-dimensional optimisation, material selection, lighting design and custom detailing to generate environments which reflect your effective requirements and aesthetic standards.',
    home: { h3: 'Interior Designing Services', text: 'Modified, practical and modern interior solutions constructed to reflect your personal style or brand uniqueness.' },
    image: { src: '/images/projects/living-dining.webp', alt: 'Interior design by Baldwa and Associates: a living room with curved seating, arched openings and soft wall lighting' },
  },
  {
    slug: 'bim-engineering', nav: 'BIM Engineering', keyword: 'BIM engineering services',
    title: 'Advanced BIM Engineering Services | Baldwa & Associates',
    description: 'Baldwa and Associates delivers specialised BIM engineering services: intelligent 3D modelling, clash discovery and data-rich documentation.',
    h1: 'Advanced BIM Engineering Services',
    body: 'Baldwa and Associates delivers specialised BIM engineering services to update project delivery and improve cross-functional coordination. Utilising intelligent 3D modeling, clash discovery and data-rich documentation, we reduce construction risks, measure resource distribution and improve collaboration among architects, engineers and contractors.',
    home: { h3: 'BIM Engineering services', text: 'Advanced construction modelling to restructure project plans, reduce difficulties and assess construction productivity.' },
    image: { src: '/images/projects/industrial-plant-services.webp', alt: 'Industrial plant services yard with scrubbers, a cooling tower and colour-coded pipework, coordinated through BIM engineering' },
  },
  {
    slug: 'architectural-consultancy', nav: 'Architectural Consultancy', keyword: 'Architectural consultancy in Udaipur',
    title: 'Inclusive Architectural Consultancy in Udaipur | Baldwa & Associates',
    description: 'Strategic architectural consultancy in Udaipur for property owners, developers and institutional clients: viability studies, master planning and design audits.',
    h1: 'Inclusive Architectural Consultancy',
    body: 'Our firm delivers strategic architectural consultancy for property owners, developers and institutional clients. We provide viability studies, master planning, regulatory policy rule and design audits to ensure your project remains commercially feasible, structurally compliant and combined with long-term goals.',
    image: { src: '/images/projects/poolside-villa.webp', alt: 'Two-storey villa with a lawn, a shaped pool and a shaded cabana, an architectural consultancy project by Baldwa and Associates' },
  },
  {
    slug: 'project-management-consultancy', nav: 'Project Management (PMC)', keyword: 'Project management consultant in Udaipur',
    title: 'Dedicated Project Management Consultancy (PMC) in Udaipur | Baldwa & Associates',
    description: 'As a trusted project management consultant in Udaipur, Baldwa and Associates oversees every phase of construction for timely, cost-effective, quality-assured delivery.',
    h1: 'Dedicated Project Management Consultancy (PMC)',
    body: 'As a trusted project management consultant, Baldwa and Associates oversees every phase of construction to safeguard timely, cost-effective and quality-assured distribution. Our PMC services involve vendor coordination, budget control, schedule tracking, quality declaration audits.',
    image: { src: '/images/projects/residence-construction.webp', alt: 'Residence under construction with concrete frames and brick walls, managed through project management consultancy' },
  },
];

// The services grouped in three (client, 2026-11-21), in this order, on the homepage notebook and the Services page.
// Text is the brief's own wording for those services. Each group links to the pages of the services it covers.
export type ServiceGroup = { key: string; title: string; text: string; slugs: string[] };
const svc = (slug: string) => SERVICES.find((s) => s.slug === slug)!;
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    key: 'pmc', title: 'PMC and Construction Management',
    text: 'Baldwa and Associates oversees every phase of construction to safeguard timely, cost-effective and quality-assured distribution: vendor coordination, budget control, schedule tracking and quality declaration audits.',
    slugs: ['project-management-consultancy'],
  },
  {
    key: 'design', title: 'Architecture, Interior Design and Consultancy',
    text: 'End-to-end preparation, conceptual design and operational management for residential, financial and institutional projects, with modified, practical and modern interior solutions and strategic architectural consultancy.',
    slugs: ['architecture', 'interior-design', 'architectural-consultancy'],
  },
  {
    key: 'bim', title: 'BIM Engineering',
    text: svc('bim-engineering').home!.text,
    slugs: ['bim-engineering'],
  },
];
// Link for a group: its tab on the Services page.
export const groupPath = (g: ServiceGroup) => `/services#${g.key}`;
export const groupLinks = (g: ServiceGroup) => [{ href: groupPath(g), label: 'View details' }];

// Services page illustrations (client, 2026-12-09): one isometric picture per group, shown left of its write-up. Cut out of
// the supplied pictures by scripts/services-dial/cutouts.py (sources in scripts/services-dial/_src/).
export const SERVICE_ART: Record<string, { src: string; alt: string; w: number; h: number }> = {
  pmc: { src: '/images/services/pmc.webp', w: 1133, h: 1200, alt: 'Isometric model of a building under construction: a concrete frame on block walls, a tower crane lifting a load, a bulldozer and an excavator on site' },
  design: { src: '/images/services/design.webp', w: 1200, h: 1098, alt: 'Isometric cutaway of a living and dining room with full-height windows, a corner wood stove, stacked firewood, wing chairs and a dining table on a herringbone floor' },
  bim: { src: '/images/services/bim.webp', w: 1200, h: 1137, alt: 'Isometric illustration of a tower rising from a tablet: the lower floors built in glass, the upper floors drawn as a wireframe model, with a crane and site vehicles' },
};

// Services page photos (2026-11-27; client, 2026-12-09: only the first four of each group are shown, in one row under the
// group's write-up): in this order. `label` shows on hover. Add photos here as the client sends them.
type Photo = { src: string; alt: string; label: string; focus?: string }; // focus: where the 4:3 tile crops (CSS object-position)
export const SERVICE_PHOTOS: Record<string, Photo[]> = {
  pmc: [
    { src: '/images/services/pmc-site-drawings.webp', alt: 'Illustration of a house under construction, its concrete frame and brick walls rising behind drawings, a compass, a set square and a hard hat', label: 'From drawing to site' }, // client, 2026-12-09 (replaced the residence under construction; cut-out flattened onto white at 4:3)
    { src: '/images/services/pmc-site-review-2.webp', alt: 'Two engineers in hard hats reviewing drawings on a tablet beside column reinforcement on site', label: 'Site review' }, // client, 2026-12-09 (replaced the site supervisor photo; then the same day a 4:3 version of it, 1448 x 1086, replaced the padded portrait; source in scripts/services-dial/_src/)
    { src: '/images/services/pmc-frame-site.webp', alt: 'Concrete frame of a five-storey building with block walls going up, a ready-mix truck parked at the gate', label: 'Building under construction' }, // client, 2026-12-09 (replaced the slab pour drone photo)
    { src: '/images/services/pmc-toilet-detail-plan-2.webp', alt: 'Toilet detail plan, 9 by 7 feet: granite counter with basin, WC, shower and tile layout with dimensions', label: 'Toilet detail plan' }, // client, 2026-12-09 (replaced the raft foundation photo; then the same day a 4:3 crop of the plan alone, 1200 x 900, replaced the square sheet with elevations)
    { src: '/images/realwork/virtual-binz-site-01.webp', alt: 'Construction team working across a reinforced concrete slab at the Virtual Binz site', label: 'Virtual Binz site' },
    { src: '/images/realwork/basement-raft-aerial.webp', alt: 'Aerial view of an excavated basement with raft reinforcement, red shuttering along the walls and column bars rising from the mesh', label: 'Basement raft' },
    { src: '/images/realwork/gattani-residence-site.webp', alt: 'Construction crew placing and levelling concrete across the reinforced slab at Gattani Residence', label: 'Gattani Residence' },
  ],
  design: [
    { src: '/images/projects/residence-exterior.webp', alt: svc('architecture').image.alt, label: 'Three-storey Residence' },
    { src: '/images/projects/living-dining.webp', alt: svc('interior-design').image.alt, label: 'Arched Living Room' },
    { src: '/images/services/design-ground-floor-plan.webp', alt: 'Rendered ground floor plan with a kitchen, bedroom, courtyard pool, living and dining areas, stairs and parking', label: 'Ground floor plan' }, // client, 2026-12-09 (replaced the Poolside Villa; padded to 4:3 with the drawing's paper colour so it isn't cropped)
    { src: '/images/projects/grocery-store.webp', alt: 'Grocery store interior with arched timber shelving bays, glass-front fridges and a timber counter', label: 'Grocery store' },
    { src: '/images/projects/dining-room.webp', alt: 'Formal dining room with a long marble table under a brass chandelier and carved relief panels on a sage wall', label: 'Formal Dining Room' },
    { src: '/images/projects/living-room-terracotta.webp', alt: 'Living room with terracotta sofas, a round timber coffee table, a woven rug and a sculpted wall panel', label: 'Living room' },
    { src: '/images/projects/arched-villa-dusk.webp', alt: 'Cream villa at dusk with arched windows, a carved timber door and a columned rotunda lounge', label: 'Arched villa' },
    { src: '/images/projects/study-curved-timber.webp', alt: 'Study and lounge with curved timber wall panels, open display shelves, rounded armchairs and a desk by the door', label: 'Study and lounge' },
    { src: '/images/projects/classic-bedroom.webp', alt: 'Classic bedroom with carved timber doors, an ornate mirror and a patterned rug', label: 'Classic Bedroom' },
    { src: '/images/projects/bedroom-mural-wall.webp', alt: 'Bedroom with a botanical mural wall framed in carved white panels, a TV unit, wall lanterns and a patterned rug', label: 'Bedroom' },
  ],
  bim: [
    { src: '/images/services/bim-glass-roof-model.webp', alt: 'BIM model of a building with a curved glass grid roof and flowing horizontal louvres, shown in colour among line-drawn neighbouring blocks', label: 'Glass roof model' }, // client, 2026-12-19 (replaced the slab pour drone photo)
    { src: '/images/services/bim-section-facade.webp', alt: 'Building section with floor levels beside a cutaway 3D model of a tower with curved facade panels and a sculpted roof', label: 'Section and 3D model' }, // client, 2026-12-19 (replaced the concrete pump; whole sheet centred at 4:3 on its own white so it isn't cropped)
    { src: '/images/services/bim-ceiling-plan-2.webp', alt: 'Ground floor ceiling plan of a retail building, its areas coloured by ceiling level, with a legend and title block', label: 'Ceiling plan' }, // client, 2026-12-19 (replaced the apartment building model; whole sheet at 4:3)
    { src: '/images/services/bim-zone-plan.webp', alt: 'Floor plan of a large curved building divided by red lines into seven numbered zones', label: 'Zone plan' }, // client, 2026-12-19 (replaced the exploded house model)
    // the bed sections drawing was taken off on request (client, 2026-12-02)
  ],
};

// Services page (client, 2026-11-21): the three service groups as tabs, like the project categories; each tab shows its services in full.
export const SERVICES_PAGE = {
  path: '/services',
  nav: 'Services',
  title: 'Architecture, Interior Design, BIM and PMC Services in Udaipur | Baldwa & Associates',
  description: 'Baldwa and Associates offers architecture, interior design, BIM engineering, architectural consultancy and project management consultancy (PMC) in Udaipur, Rajasthan.',
  h1: HOME.servicesH2,
};

// ---------- Projects and Contact ----------
export const PROJECTS_PAGE = {
  path: '/projects',
  nav: 'Projects',
  title: 'Architecture and Interior Design Projects | Baldwa & Associates',
  description: 'Explore selected architecture and interior design work by Baldwa and Associates.',
  h1: 'Projects shaped through design and detail',
};

export const CONTACT_PAGE = {
  path: '/contact',
  nav: 'Contact Us',
  title: 'Contact Baldwa and Associates | Start a Project',
  description: 'Start a conversation with Baldwa and Associates about architecture, interior design, BIM engineering or project management.',
  h1: 'Start with a site and a conversation',
};

// ---------- FAQ (on-page, also published as FAQPage structured data) ----------
export const FAQ = [
  { q: 'What services does Baldwa and Associates offer?', a: 'Baldwa and Associates delivers end-to-end architectural planning, BIM engineering, interior design, Vastu consultation and project management services for residential and financial spaces.' },
  { q: 'Where is Baldwa and Associates located?', a: 'Our main studio is resided in India and we implement architectural, interior and BIM projects nationwide.' },
  { q: 'What are BIM engineering services?', a: 'Building information modeling (BIM) utilises intelligent 3D digital models to streamline architectural design, clash detection, cost estimation and on-site construction management.' },
  { q: 'Why should I hire a professional architecture firm?', a: 'A licensed architecture firm safeguards your project meets resident building bylaws, enhances space and natural light, stays within budget and balances structural security with aesthetics.' },
  { q: 'Does Baldwa and Associates handle both architecture and interior design?', a: 'Yes. We provide incorporated architecture and interior design services, handling everything from initial structural plans and 3D advancements to material selection and turnkey interior implementation.' },
  // PMC questions (client, 2026-12-09, wording as supplied; the second names Udaipur, as the client wrote it)
  { q: 'What does a project management consultant do?', a: 'Coordinates vendors, budgets, schedules and quality checks throughout construction.' },
  { q: 'Why hire a PMC in Udaipur?', a: 'To help control costs, reduce delays and keep construction on track.' },
  { q: 'What PMC services does Baldwa and Associates offer?', a: 'Vendor coordination, budget control, schedule tracking and quality audits.' },
];

// ---------- Navigation ----------
// Menu (client, 2026-11-21): four pages only. The services are reached from the Services page.
// Homepage footer: About, then the three service groups as the Services page names them (client, 2026-12-09: the footer still
// listed the five old service pages).
export const HOME_FOOTER_LINKS = [
  { href: ABOUT.path, label: ABOUT.nav },
  ...SERVICE_GROUPS.map((g) => ({ href: groupPath(g), label: g.title })),
];

export const PAGE_LINKS = [
  { href: ABOUT.path, label: ABOUT.nav },
  { href: PROJECTS_PAGE.path, label: PROJECTS_PAGE.nav },
  { href: SERVICES_PAGE.path, label: SERVICES_PAGE.nav },
  { href: CONTACT_PAGE.path, label: CONTACT_PAGE.nav },
];

// Structured data for search engines (organisation, from the brief's brand facts only).
export const ORG_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: BRAND.long,
  alternateName: BRAND.name,
  description: BRAND.summary,
  address: { '@type': 'PostalAddress', streetAddress: CONTACT.address.street, addressLocality: BRAND.city, addressRegion: BRAND.region, addressCountry: 'IN' },
  telephone: CONTACT.tel,
  email: CONTACT.email,
  sameAs: [CONTACT.instagram.href],
  areaServed: [BRAND.region, BRAND.country],
  knowsAbout: ['Architecture', 'BIM Engineering', 'Interior Designing', 'Architecture Consulting', 'Project Management Consultancy'],
};

export const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};
