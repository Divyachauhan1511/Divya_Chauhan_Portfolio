export type ProjectCategory = 'Residential' | 'Commercial';
export type PlateKind = 'space-plan' | '3d-render' | 'mood-board';

export interface ProjectPlate {
  id: string;
  pageNumber: number;
  title: string;
  subtitle: string;
  kind: PlateKind;
  src: string;
  caption: string;
}

export interface RoomSpecification {
  name: string;
  dimensions: string;
  notes: string;
}

export interface MaterialSwatch {
  name: string;
  hex: string;
  finish: string;
}

export interface PortfolioProject {
  id: string;
  indexLabel: string;
  title: string;
  category: ProjectCategory;
  pageRange: string;
  scopeItems: string[];
  scopeSummary: string;
  hasRendersAndMoodBoards: boolean;
  brief: string;
  designConcept: string;
  heroPlateSrc: string;
  heroPlateAlt: string;
  plates: ProjectPlate[];
  rooms: RoomSpecification[];
  palette: MaterialSwatch[];
  keyElements: string[];
  vibe: string[];
}

export interface DeckSlide {
  pageNumber: number;
  label: string;
  section: string;
  src: string;
  projectId?: string;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  organization: string;
  discipline: 'Engineering' | 'Interior Design';
  summary: string;
}

export const DESIGNER_PROFILE = {
  name: 'Divya Chauhan',
  title: 'Interior Design',
  year: '2026',
  tagline: 'Designing spaces that hold stories.',
  basedIn: 'Ahmedabad',
  email: 'chauhandivya1511@gmail.com',
  phone: '9925469952',
  linkedinHandle: 'divya--chauhan',
  linkedinUrl: 'https://www.linkedin.com/in/divya--chauhan',
  pdfUrl: '/assets/aistudio/Divya_Chauhan_Portfolio_42fc19d7.pdf',
  portraitPlateSrc: '/assets/aistudio/Portfolio_page-02_bb7379f4.png',
  coverPlateSrc: '/assets/aistudio/Portfolio_page-01_0cb36b05.png',
  bio: 'I am an interior design student with an engineering background. After a B.Tech in Computer Science, I moved into interior design, and I now bring structured thinking and a hands-on love of making – wood carving, texture art, clay modelling – into the spaces I design. I am looking to contribute fresh ideas and keep growing in the field.',
  education: [
    {
      degree: 'M.Voc in Interior Design',
      institution: 'NIF Global Institute, Ahmedabad',
      period: '2025 – Present',
    },
    {
      degree: 'B.Tech, Computer Science & Engineering',
      institution: 'Sal Institute of Technology & Engineering Research',
      period: '2020 – 2024',
    },
  ],
  tools: ['AutoCAD', 'SketchUp', 'V-Ray', 'Enscape', 'Photoshop', 'Microsoft Office'],
  craft: ['Wood carving', 'Texture art', 'Clay modelling', 'Logo & banner design'],
  internships: [
    {
      company: 'Riseic Interior Solutions Pvt. Ltd.',
      role: 'Interior Design Internship',
      period: 'Aug – Nov 2026',
    },
    {
      company: 'Shaligram Infotech',
      role: 'Software Engineering Internship',
      period: 'Jan – Apr 2024',
    },
    {
      company: 'Megespider Infowed Pvt. Ltd.',
      role: 'Engineering Internship',
      period: 'Jul – Aug 2023',
    },
  ],
  languages: ['English', 'Hindi', 'Gujarati'],
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'btech-2020',
    period: '2020',
    title: 'B.Tech begins',
    organization: 'Sal Institute of Technology & Engineering Research',
    discipline: 'Engineering',
    summary:
      'Started Computer Science & Engineering, building systems thinking, spatial logic, and technical precision.',
  },
  {
    id: 'megespider-2023',
    period: 'Jul – Aug 2023',
    title: 'Engineering Internship',
    organization: 'Megespider Infowed Pvt. Ltd.',
    discipline: 'Engineering',
    summary:
      'Applied structured problem-solving in a collaborative software delivery environment.',
  },
  {
    id: 'shaligram-2024',
    period: 'Jan – Apr 2024',
    title: 'Software Internship & Graduation',
    organization: 'Shaligram Infotech',
    discipline: 'Engineering',
    summary:
      'Completed final-semester industry internship and graduated with a B.Tech in Computer Science & Engineering.',
  },
  {
    id: 'mvoc-2025',
    period: '2025',
    title: 'M.Voc in Interior Design',
    organization: 'NIF Global Institute, Ahmedabad',
    discipline: 'Interior Design',
    summary:
      'Transitioned from code to spatial composition—mastering AutoCAD space planning, SketchUp, V-Ray, Enscape, and material curation.',
  },
  {
    id: 'riseic-2026',
    period: 'Aug – Nov 2026',
    title: 'Interior Design Internship',
    organization: 'Riseic Interior Solutions Pvt. Ltd.',
    discipline: 'Interior Design',
    summary:
      'Translated residential and commercial concepts into detailed layouts, client mood boards, and 3D visualization plates.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'aadhvan-shine',
    indexLabel: '01',
    title: 'Aadhvan Shine',
    category: 'Residential',
    pageRange: 'P. 06–08',
    scopeItems: ['Space planning', '3D renders – 1 room (bedroom)', 'Mood board'],
    scopeSummary: 'Space Planning / 3D Renders / Mood Board',
    hasRendersAndMoodBoards: true,
    brief:
      'A serene 3-bedroom apartment layout structured for a multi-generational family, anchored by a mauve-and-linen bedroom suite that balances rest with an integrated study alcove.',
    designConcept:
      'Modern and serene bedroom with soft linen textures, geometric arch line-art on a muted mauve feature wall, curved mirror niche, and layered ambient, task, and LED strip lighting.',
    heroPlateSrc: '/assets/aistudio/Portfolio_page-07_5a272d12.png',
    heroPlateAlt: 'Aadhvan Shine bedroom 3D renders featuring mauve geometric wall and linen wardrobes',
    plates: [
      {
        id: 'aadhvan-plan',
        pageNumber: 6,
        title: 'Space Plan',
        subtitle: 'Full apartment layout & zoning',
        kind: 'space-plan',
        src: '/assets/aistudio/Portfolio_page-06_65f51755.png',
        caption: 'Color-coded CAD plan detailing Living, Kitchen & Dining, Master Bedroom, Parent Room, and Kids Room.',
      },
      {
        id: 'aadhvan-renders',
        pageNumber: 7,
        title: 'Bedroom — 3D Renders',
        subtitle: 'Multi-angle Enscape/V-Ray views',
        kind: '3d-render',
        src: '/assets/aistudio/Portfolio_page-07_5a272d12.png',
        caption: 'Full-height woven linen laminate wardrobes with slim black handles, integrated study desk, and sunlit window.',
      },
      {
        id: 'aadhvan-moodboard',
        pageNumber: 8,
        title: 'Mood Board — Bedroom',
        subtitle: 'Modern · Elegant · Timeless',
        kind: 'mood-board',
        src: '/assets/aistudio/Portfolio_page-08_bb714af7.png',
        caption: 'Mauve Purple, Warm Beige, Soft Grey, Cream, and Charcoal paired with linen fabric, matte laminate, and wood.',
      },
    ],
    rooms: [
      { name: 'Master Bedroom', dimensions: "9'-5\" × 16'-1\"", notes: 'Bed, wardrobe, study with storage for newborn, specified dressing' },
      { name: 'Parents Room', dimensions: "13'-5\" × 10'-1\"", notes: 'Single 6×4 bed, 4 ft wardrobe, specified dressing' },
      { name: 'Kids Room', dimensions: "8'-11\" × 10'-1\"", notes: 'Sofa cum bed, wardrobe, dedicated puja unit' },
      { name: 'Living Room', dimensions: "9'-11\" × 17'-4.5\"", notes: 'L-shaped sofa, TV unit, console, partition' },
      { name: 'Kitchen & Dining', dimensions: "10'-3\" × 11'-7.5\"", notes: '4-seater dining table, crockery unit, service counter' },
    ],
    palette: [
      { name: 'Mauve Purple', hex: '#7A5962', finish: 'Matte Feature Paint' },
      { name: 'Warm Beige', hex: '#C6B39E', finish: 'Linen Laminate' },
      { name: 'Soft Grey', hex: '#8F9092', finish: 'Upholstery' },
      { name: 'Cream', hex: '#E4DCD0', finish: 'Stone Flooring' },
      { name: 'Charcoal', hex: '#2E2E2F', finish: 'Metal Accents' },
    ],
    keyElements: ['Feature Wall Arch Art', 'Curved Pill Mirror', 'Backlit Wall Niche', 'Integrated Study Desk'],
    vibe: ['Calm', 'Luxurious', 'Contemporary', 'Minimal'],
  },
  {
    id: 'shilp-serene',
    indexLabel: '02',
    title: 'Shilp Serene',
    category: 'Residential',
    pageRange: 'P. 09–16',
    scopeItems: [
      'Space planning',
      '3D renders – 3 rooms (living & kitchen, 2 bedrooms)',
      'Mood boards – 3',
    ],
    scopeSummary: 'Space Planning / 3D Renders / Mood Boards',
    hasRendersAndMoodBoards: true,
    brief:
      'A comprehensive residential design spanning entry vestibule, kitchen, open living-dining, and two distinct bedrooms—unified by warm oak timber, ivory laminates, and white marble flooring.',
    designConcept:
      'Modern living in harmony: slatted oak partitions divide dining and lounge without blocking daylight, while bedrooms pair subtle curved wall mouldings and botanical murals with brushed brass hardware.',
    heroPlateSrc: '/assets/aistudio/Portfolio_page-10_2a8d2069.png',
    heroPlateAlt: 'Shilp Serene living and dining 3D renders with oak slat TV partition and marble floor',
    plates: [
      {
        id: 'shilp-plan',
        pageNumber: 9,
        title: 'Space Plan',
        subtitle: '3BHK circulation & furniture layout',
        kind: 'space-plan',
        src: '/assets/aistudio/Portfolio_page-09_a81b8d49.png',
        caption: 'Detailed furniture placement across Living, Kitchen/Dining, Master Bedroom, Kid’s Bedroom, and Parent Bedroom.',
      },
      {
        id: 'shilp-living-renders',
        pageNumber: 10,
        title: 'Living & Dining — 3D Renders',
        subtitle: 'Open-plan social spine',
        kind: '3d-render',
        src: '/assets/aistudio/Portfolio_page-10_2a8d2069.png',
        caption: 'Timber-slat TV partition, floating console, emerald dining chairs, and geometric plaster relief wall.',
      },
      {
        id: 'shilp-entry-renders',
        pageNumber: 11,
        title: 'Entry & Kitchen — 3D Renders',
        subtitle: 'Foyer, modular kitchen & pantry',
        kind: '3d-render',
        src: '/assets/aistudio/Portfolio_page-11_6620e0f9.png',
        caption: 'Fluted foyer shoe cabinet, matte beige cabinetry, backlit open spice niches, and concealed utility pantry.',
      },
      {
        id: 'shilp-living-moodboard',
        pageNumber: 12,
        title: 'Mood Board — Living',
        subtitle: 'Modern Living in Harmony',
        kind: 'mood-board',
        src: '/assets/aistudio/Portfolio_page-12_3247c03d.png',
        caption: 'Ivory White, Sand Beige, Sage Green, Wood Oak, Taupe Grey, and Brass Gold material board.',
      },
      {
        id: 'shilp-bed1-renders',
        pageNumber: 13,
        title: 'Bedroom 1 — 3D Renders',
        subtitle: 'Geometric oak-inlay suite',
        kind: '3d-render',
        src: '/assets/aistudio/Portfolio_page-13_18bdebb3.png',
        caption: 'Chevron oak-inlay sliding wardrobe, textured beige headboard wall, and arched wall panel reliefs.',
      },
      {
        id: 'shilp-bed1-moodboard',
        pageNumber: 14,
        title: 'Mood Board — Bedroom 1',
        subtitle: 'Modern · Calm · Elegant',
        kind: 'mood-board',
        src: '/assets/aistudio/Portfolio_page-14_e0743dae.png',
        caption: 'Warm oak inlays, textured plaster wall finish, globe brass sconce, and taupe drapery.',
      },
      {
        id: 'shilp-bed2-renders',
        pageNumber: 15,
        title: 'Bedroom 2 — 3D Renders',
        subtitle: 'Botanical wall & fluted panelling',
        kind: '3d-render',
        src: '/assets/aistudio/Portfolio_page-15_9fb21e5c.png',
        caption: 'Sage botanical wall mural beneath vertical fluted strips, paired with arched dressing niche and brass ring pulls.',
      },
      {
        id: 'shilp-bed2-moodboard',
        pageNumber: 16,
        title: 'Mood Board — Bedroom 2',
        subtitle: 'Calm · Elegant · Timeless',
        kind: 'mood-board',
        src: '/assets/aistudio/Portfolio_page-16_6c66b193.png',
        caption: 'Botanical accent wall, sheer & blackout taupe curtains, hexagonal wall planters, and brass hardware.',
      },
    ],
    rooms: [
      { name: 'Living Room', dimensions: "9'-11\" × 15'-9\"", notes: 'L-sofa, nesting round coffee tables, TV slat partition' },
      { name: 'Kitchen & Dining', dimensions: "10'-6\" × 14'-11\"", notes: '4-seater dining, service table, refrigerator & pantry niche' },
      { name: 'Master Bedroom', dimensions: "9'-7\" × 13'-6\"", notes: 'Wardrobe, open shelf, dressing table' },
      { name: "Kid's Bedroom", dimensions: "9'-7\" × 10'-6\"", notes: 'Single bed, wardrobe, vertical shelf' },
      { name: 'Parent Bedroom', dimensions: "11'-10\" × 9'-9\"", notes: 'Wardrobe, side table & dressing unit' },
    ],
    palette: [
      { name: 'Ivory White', hex: '#F2EDE4', finish: 'Matte Laminate' },
      { name: 'Sand Beige', hex: '#DFD2BE', finish: 'Textured Wall Panel' },
      { name: 'Sage Green', hex: '#8D9979', finish: 'Accent Upholstery' },
      { name: 'Warm Oak', hex: '#9D6538', finish: 'Veneer & Timber Slats' },
      { name: 'Brass Gold', hex: '#C69D59', finish: 'Hardware & Sconces' },
    ],
    keyElements: ['Timber Slat TV Divider', 'Chevron Oak Wardrobe', 'Botanical Mural Wall', 'Backlit Spice Niches'],
    vibe: ['Timeless', 'Minimal', 'Warm Harmony', 'Elegant'],
  },
  {
    id: 'arise-vibrant',
    indexLabel: '03',
    title: 'Arise Vibrant',
    category: 'Residential',
    pageRange: 'P. 17–21',
    scopeItems: ['Space planning', '3D renders – 2 rooms (bedrooms)', 'Mood boards – 2'],
    scopeSummary: 'Space Planning / 3D Renders / Mood Boards',
    hasRendersAndMoodBoards: true,
    brief:
      'A smartly planned 3-bedroom residence featuring space-saving built-ins—including a hidden toilet door and foldable study/ironing unit—paired with two nature-inspired bedroom concepts.',
    designConcept:
      'Where comfort meets elegance: Bedroom 1 pairs a blush-floral watercolor mural with an organic mirror and pendant lamp; Bedroom 2 contrasts a sage recessed alcove with circular porthole wardrobe handles.',
    heroPlateSrc: '/assets/aistudio/Portfolio_page-18_34bfdc06.png',
    heroPlateAlt: 'Arise Vibrant Bedroom 1 3D renders with floral wall mural and organic mirror',
    plates: [
      {
        id: 'arise-plan',
        pageNumber: 17,
        title: 'Space Plan',
        subtitle: 'Compact zoning & smart joinery',
        kind: 'space-plan',
        src: '/assets/aistudio/Portfolio_page-17_f4140ec7.png',
        caption: 'Layout featuring Master, Parent, and Guest rooms, Dining, Puja Unit, Kitchen, Wash Area, and hidden door joinery.',
      },
      {
        id: 'arise-bed1-renders',
        pageNumber: 18,
        title: 'Bedroom 1 — 3D Renders',
        subtitle: 'Floral mural & pendant ambiance',
        kind: '3d-render',
        src: '/assets/aistudio/Portfolio_page-18_34bfdc06.png',
        caption: 'Blush floral backdrop, vertical fluted soffit, organic wavy dressing mirror, and backlit open shelves.',
      },
      {
        id: 'arise-bed1-moodboard',
        pageNumber: 19,
        title: 'Mood Board — Bedroom 1',
        subtitle: 'Modern · Serene · Elegant',
        kind: 'mood-board',
        src: '/assets/aistudio/Portfolio_page-19_3a3f6eca.png',
        caption: 'Blush Pink, Sage Green, Soft Grey, Cream Beige, and Charcoal Black material specification.',
      },
      {
        id: 'arise-bed2-renders',
        pageNumber: 20,
        title: 'Bedroom 2 — 3D Renders',
        subtitle: 'Sage alcove & porthole joinery',
        kind: '3d-render',
        src: '/assets/aistudio/Portfolio_page-20_988e135d.png',
        caption: 'Arched sage green bed alcove, custom circular-cutout wardrobe doors, and striped linen bedding.',
      },
      {
        id: 'arise-bed2-moodboard',
        pageNumber: 21,
        title: 'Mood Board — Bedroom 2',
        subtitle: 'Calm · Modern · Timeless',
        kind: 'mood-board',
        src: '/assets/aistudio/Portfolio_page-21_fd3ba1f1.png',
        caption: 'Nature-inspired board combining sage upholstery, warm wood fan & slats, magnolia art prints, and stone texture.',
      },
    ],
    rooms: [
      { name: 'Master Room', dimensions: "12'-5\" × 9'-11\"", notes: 'Hidden toilet door, foldable study/ironing unit, dressing' },
      { name: 'Parent Room', dimensions: "9'-11\" × 11'-5\"", notes: "5'-6\" × 6'-6\" bed, wardrobe, dressing" },
      { name: 'Guest Room', dimensions: "10'-0\" × 10'-0\"", notes: "4' × 6' bed, full-wall wardrobe" },
      { name: 'Living & Dining', dimensions: "10'-11\" × 16'-0\" / 10'-3\" × 9'-3\"", notes: 'Twin sofas, puja unit, open dining core' },
      { name: 'Kitchen & Wash', dimensions: "9'-0\" × 8'-11\" / 4'-10\" × 4'-9\"", notes: 'L-counter, fridge niche, attached utility wash area' },
    ],
    palette: [
      { name: 'Blush Pink', hex: '#D8B4AE', finish: 'Watercolor Mural' },
      { name: 'Sage Green', hex: '#7D8A6E', finish: 'Recessed Alcove Paint' },
      { name: 'Cream Beige', hex: '#E3DAD0', finish: 'Matte Laminate' },
      { name: 'Warm Wood', hex: '#7A4E2D', finish: 'Veneer Base & Fan' },
      { name: 'Charcoal Black', hex: '#2F2F31', finish: 'Hardware & Frames' },
    ],
    keyElements: ['Watercolor Floral Mural', 'Organic Curved Mirror', 'Porthole Cutout Wardrobe', 'Concealed Study/Iron'],
    vibe: ['Nature Inspired', 'Calm Ambience', 'Functional', 'Sophisticated'],
  },
  {
    id: 'royal-revanta',
    indexLabel: '04',
    title: 'Royal Revanta',
    category: 'Residential',
    pageRange: 'P. 22',
    scopeItems: ['Space planning'],
    scopeSummary: 'Space Planning',
    hasRendersAndMoodBoards: false,
    brief:
      'An expansive 4-bedroom luxury residence layout centered around a 24-foot living hall, three planted balconies, formal vestibule-foyer entry, dedicated puja room, and servant quarters.',
    designConcept:
      'Zoned for grandeur and privacy: public entertaining rooms flow onto a 25-foot landscaped balcony, while Bedrooms 3 and 4 interlock through a central shared dressing & wardrobe spine.',
    heroPlateSrc: '/assets/aistudio/Portfolio_page-22_c631c734.png',
    heroPlateAlt: 'Royal Revanta luxury 4-bedroom apartment space plan with landscaped balconies',
    plates: [
      {
        id: 'royal-plan',
        pageNumber: 22,
        title: 'Space Plan',
        subtitle: 'Luxury 4BHK architectural plan',
        kind: 'space-plan',
        src: '/assets/aistudio/Portfolio_page-22_c631c734.png',
        caption: 'Complete floor plan including Foyer, Vestibule, Living, Kitchen, 4 Bedrooms, 3 Balconies, Puja Unit, and Servant Room.',
      },
    ],
    rooms: [
      { name: 'Living Room', dimensions: "24'-0\" × 22'-5\"", notes: 'Grand U-sofa lounge, lounge chairs, 6-seater dining zone' },
      { name: 'Kitchen & Wash', dimensions: "16'-8\" × 12'-10\"", notes: 'Central prep island, wash area (8\'-0\" × 8\'-11\")' },
      { name: 'Bedroom 2 (Suite)', dimensions: "20'-0\" × 13'-0\"", notes: "Attached bath (7'-9\" × 13'), private balcony access" },
      { name: 'Bedrooms 3 & 4', dimensions: "17'-4\" × 16'-0\" each", notes: 'Shared central wardrobe & dressing spine, balconies' },
      { name: 'Balcony 1', dimensions: "25'-0\" × 7'-8\"", notes: 'Planted terrace lounge overlooking living room' },
    ],
    palette: [
      { name: 'Drafting Slate', hex: '#43464B', finish: 'Structural Walls' },
      { name: 'Sage Terrace', hex: '#C7E2B6', finish: 'Landscaped Balconies' },
      { name: 'Cyan Wet Zone', hex: '#A4DEFA', finish: 'Toilets & Wash Area' },
    ],
    keyElements: ['25 ft Terrace Balcony', 'Formal Vestibule & Foyer', 'Shared Dressing Spine', 'Dedicated Puja & Staff Wing'],
    vibe: ['Expansive', 'Private Zoning', 'Indoor-Outdoor', 'Balanced'],
  },
  {
    id: 'trinity-sky',
    indexLabel: '05',
    title: 'Trinity Sky',
    category: 'Residential',
    pageRange: 'P. 23',
    scopeItems: ['Space planning'],
    scopeSummary: 'Space Planning',
    hasRendersAndMoodBoards: false,
    brief:
      'A crisp 2-bedroom apartment space plan maximizing storage and natural window light—introducing built-in window seating in the master suite and a compact breakfast bar anchoring the dining-kitchen spine.',
    designConcept:
      'Every square foot earns its keep: entry shoerack and console lead into a 16-foot living room, while dual wardrobes, open display shelves, and a quiet puja unit nest cleanly along structural walls.',
    heroPlateSrc: '/assets/aistudio/Portfolio_page-23_fa6213ac.png',
    heroPlateAlt: 'Trinity Sky 2-bedroom apartment space plan with window seating and breakfast bar',
    plates: [
      {
        id: 'trinity-plan',
        pageNumber: 23,
        title: 'Space Plan',
        subtitle: '2BHK functional apartment plan',
        kind: 'space-plan',
        src: '/assets/aistudio/Portfolio_page-23_fa6213ac.png',
        caption: 'Detailed CAD plan covering Living Room, Dining/Kitchen, Parent Room, Master Room, and wet areas.',
      },
    ],
    rooms: [
      { name: 'Living Room', dimensions: "10'-0\" × 16'-0\"", notes: 'Sofa, accent armchair, TV console, entry shoerack' },
      { name: 'Dining / Kitchen', dimensions: "9'-2\" × 14'-2\"", notes: 'Breakfast table, crockery unit, fridge, deep storage' },
      { name: 'Master Room', dimensions: "10'-0\" × 13'-3\"", notes: '6×6 bed, window seating, dressing table, wardrobe, open shelf' },
      { name: 'Parent Room', dimensions: "10'-0\" × 10'-0\"", notes: '6×6 bed, side tables, puja unit niche, wardrobe' },
    ],
    palette: [
      { name: 'Limestone Base', hex: '#F3EFE6', finish: 'Plan Ground' },
      { name: 'Terrace Mint', hex: '#CDE4BD', finish: 'Balcony Utility' },
      { name: 'Wet Zone Blue', hex: '#A4DEFA', finish: 'Attached Baths' },
    ],
    keyElements: ['Built-In Window Seating', 'Breakfast Bar Counter', 'Integrated Puja Niche', 'Entry Shoerack Wall'],
    vibe: ['Compact', 'Daylit', 'Ergonomic', 'Organized'],
  },
  {
    id: 'office-space-plan',
    indexLabel: '06',
    title: 'Office',
    category: 'Commercial',
    pageRange: 'P. 24',
    scopeItems: ['Space planning'],
    scopeSummary: 'Space Planning',
    hasRendersAndMoodBoards: false,
    brief:
      'A linear commercial office floor plan engineered for smooth acoustic and visual separation—guiding visitors from reception past low-partition staff desks to two private executive cabins.',
    designConcept:
      'Clear circulation corridor (3\'-4.5" wide) runs alongside full-wall storage and temple niche, while service utilities (pantry with under-counter fridge and washroom) tuck neatly behind reception.',
    heroPlateSrc: '/assets/aistudio/Portfolio_page-24_603944a1.png',
    heroPlateAlt: 'Commercial Office space plan with reception, staff workstations, pantry, and two cabins',
    plates: [
      {
        id: 'office-plan',
        pageNumber: 24,
        title: 'Space Plan',
        subtitle: 'Commercial studio & executive cabins',
        kind: 'space-plan',
        src: '/assets/aistudio/Portfolio_page-24_603944a1.png',
        caption: 'Precision commercial layout with exact furniture dimensions for reception, staff tables, pantry, Cabin 1, and Cabin 2.',
      },
    ],
    rooms: [
      { name: 'Reception Area', dimensions: "8'-10\" × 8'-7\"", notes: "Reception desk (1'-2\" × 4'-6\") & temple niche" },
      { name: 'Staff Workstations', dimensions: "8'-3\" × 10'-8\"", notes: "Twin worktables (1'-9\" × 10'-8\") with low-height partition" },
      { name: 'Cabin 1 (Executive)', dimensions: "13'-0\" × 9'-0\"", notes: "Main desk (2'-6\" × 6'), side table, TV provision & sofa" },
      { name: 'Cabin 2', dimensions: "8'-3\" × 5'-9\"", notes: "Focused desk (2' × 4'-3\") & side storage" },
      { name: 'Pantry & Washroom', dimensions: "4'-2\" × 3'-6\" / 3'-10\" × 4'-9\"", notes: 'Under-platform fridge provision & compact washroom' },
    ],
    palette: [
      { name: 'Drafting Charcoal', hex: '#43464B', finish: 'Acoustic Partitions' },
      { name: 'Warm Timber', hex: '#D7A384', finish: 'Workstation Tops' },
      { name: 'Service Cyan', hex: '#A4DEFA', finish: 'Washroom Core' },
    ],
    keyElements: ['Low-Height Acoustic Partition', 'Dual Executive Cabins', '14\'-6" Wall Storage Spine', 'Compact Service Pantry'],
    vibe: ['Efficient', 'Acoustic Clarity', 'Welcoming', 'Structured'],
  },
];

export const DECK_SLIDES: DeckSlide[] = [
  { pageNumber: 1, label: 'Cover — Designing spaces that hold stories', section: 'Introduction', src: '/assets/aistudio/Portfolio_page-01_0cb36b05.png' },
  { pageNumber: 2, label: 'Divya Chauhan — The person behind the practice', section: 'About', src: '/assets/aistudio/Portfolio_page-02_bb7379f4.png' },
  { pageNumber: 3, label: 'The practice, at a glance', section: 'Profile', src: '/assets/aistudio/Portfolio_page-03_a639b217.png' },
  { pageNumber: 4, label: 'The Journey Map — From code to composition', section: 'Journey', src: '/assets/aistudio/Portfolio_page-04_68c9bf6b.png' },
  { pageNumber: 5, label: 'Selected Works — Project Index', section: 'Selected Works', src: '/assets/aistudio/Portfolio_page-05_5c91c4d1.png' },
  { pageNumber: 6, label: '01 Aadhvan Shine — Space Plan', section: 'Project 01', src: '/assets/aistudio/Portfolio_page-06_65f51755.png', projectId: 'aadhvan-shine' },
  { pageNumber: 7, label: '01 Aadhvan Shine — Bedroom 3D Renders', section: 'Project 01', src: '/assets/aistudio/Portfolio_page-07_5a272d12.png', projectId: 'aadhvan-shine' },
  { pageNumber: 8, label: '01 Aadhvan Shine — Bedroom Mood Board', section: 'Project 01', src: '/assets/aistudio/Portfolio_page-08_bb714af7.png', projectId: 'aadhvan-shine' },
  { pageNumber: 9, label: '02 Shilp Serene — Space Plan', section: 'Project 02', src: '/assets/aistudio/Portfolio_page-09_a81b8d49.png', projectId: 'shilp-serene' },
  { pageNumber: 10, label: '02 Shilp Serene — Living & Dining Renders', section: 'Project 02', src: '/assets/aistudio/Portfolio_page-10_2a8d2069.png', projectId: 'shilp-serene' },
  { pageNumber: 11, label: '02 Shilp Serene — Entry & Kitchen Renders', section: 'Project 02', src: '/assets/aistudio/Portfolio_page-11_6620e0f9.png', projectId: 'shilp-serene' },
  { pageNumber: 12, label: '02 Shilp Serene — Living Mood Board', section: 'Project 02', src: '/assets/aistudio/Portfolio_page-12_3247c03d.png', projectId: 'shilp-serene' },
  { pageNumber: 13, label: '02 Shilp Serene — Bedroom 1 Renders', section: 'Project 02', src: '/assets/aistudio/Portfolio_page-13_18bdebb3.png', projectId: 'shilp-serene' },
  { pageNumber: 14, label: '02 Shilp Serene — Bedroom 1 Mood Board', section: 'Project 02', src: '/assets/aistudio/Portfolio_page-14_e0743dae.png', projectId: 'shilp-serene' },
  { pageNumber: 15, label: '02 Shilp Serene — Bedroom 2 Renders', section: 'Project 02', src: '/assets/aistudio/Portfolio_page-15_9fb21e5c.png', projectId: 'shilp-serene' },
  { pageNumber: 16, label: '02 Shilp Serene — Bedroom 2 Mood Board', section: 'Project 02', src: '/assets/aistudio/Portfolio_page-16_6c66b193.png', projectId: 'shilp-serene' },
  { pageNumber: 17, label: '03 Arise Vibrant — Space Plan', section: 'Project 03', src: '/assets/aistudio/Portfolio_page-17_f4140ec7.png', projectId: 'arise-vibrant' },
  { pageNumber: 18, label: '03 Arise Vibrant — Bedroom 1 Renders', section: 'Project 03', src: '/assets/aistudio/Portfolio_page-18_34bfdc06.png', projectId: 'arise-vibrant' },
  { pageNumber: 19, label: '03 Arise Vibrant — Bedroom 1 Mood Board', section: 'Project 03', src: '/assets/aistudio/Portfolio_page-19_3a3f6eca.png', projectId: 'arise-vibrant' },
  { pageNumber: 20, label: '03 Arise Vibrant — Bedroom 2 Renders', section: 'Project 03', src: '/assets/aistudio/Portfolio_page-20_988e135d.png', projectId: 'arise-vibrant' },
  { pageNumber: 21, label: '03 Arise Vibrant — Bedroom 2 Mood Board', section: 'Project 03', src: '/assets/aistudio/Portfolio_page-21_fd3ba1f1.png', projectId: 'arise-vibrant' },
  { pageNumber: 22, label: '04 Royal Revanta — Space Plan', section: 'Project 04', src: '/assets/aistudio/Portfolio_page-22_c631c734.png', projectId: 'royal-revanta' },
  { pageNumber: 23, label: '05 Trinity Sky — Space Plan', section: 'Project 05', src: '/assets/aistudio/Portfolio_page-23_fa6213ac.png', projectId: 'trinity-sky' },
  { pageNumber: 24, label: '06 Office — Space Plan', section: 'Project 06', src: '/assets/aistudio/Portfolio_page-24_603944a1.png', projectId: 'office-space-plan' },
  { pageNumber: 25, label: 'Thank you for viewing — Contact', section: 'Closing', src: '/assets/aistudio/Portfolio_page-25_e432aa8d.png' },
];
