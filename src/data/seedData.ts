import type { Collection, Product, SiteConfig } from '../types';

export const INITIAL_SITE_CONFIG: SiteConfig = {
  announcementText: '',
  announcementEnabled: false,
  messengerHandle: 'https://www.facebook.com/profile.php?id=61593796634069',
  heroImage:
    'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1600&q=85',
  heroTitle: 'THRIFTVILLE',
  heroQuote: 'Good clothes deserve another round.',
  heroSubtitle: 'Curated secondhand. Distinctive finds.',
  heroCtaLabel: 'Explore Collection',
  heroCtaLink: '/shop',
  editorialImage:
    'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1600&q=85',
  editorialQuote: 'Not everything new is better.',
  editorialBody:
    'A curated collection of secondhand pieces worth wearing again, inspected, steamed, and measured by hand.',
  editorialCtaLabel: 'Discover the Collection',
};

export const COLLECTIONS: Collection[] = [
  {
    slug: 'sportswear',
    name: 'Sportswear',
    shortDescription: '90s track jackets, nylon shells, and athletic silhouettes.',
    editorialNote:
      'Lightweight technical fabrics, vintage piping, and relaxed cuts built for daily movement.',
    image:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'streetwear',
    name: 'Streetwear',
    shortDescription: 'Heavyweight hoodies, boxy layers, and utilitarian staples.',
    editorialNote:
      'Dropped shoulders, washed fleece, and quiet everyday weight inspired by contemporary street uniforms.',
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'vintage-finds',
    name: 'Vintage Finds',
    shortDescription: 'One-of-one outerwear, weathered denim, and archival pieces.',
    editorialNote:
      'Garments that earned their patina over decades. Each piece is sourced individually and strictly one of one.',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'everyday-wear',
    name: 'Everyday Wear',
    shortDescription: 'Clean knits, crisp shirting, and dependable rotation essentials.',
    editorialNote:
      'Restrained silhouettes in neutral tones designed to layer effortlessly across seasons.',
    image:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'graphic-tees',
    name: 'Graphic Tees',
    shortDescription: 'Single-stitch prints, faded cotton, and archival typography.',
    editorialNote:
      'Softened by wash and wear, featuring restrained prints and boxy vintage proportions.',
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'tv-mizuno-001',
    sku: 'TV-SP-001',
    name: 'Mizuno Raglan Script Sweatshirt',
    slug: 'mizuno-raglan-script-sweatshirt',
    brand: 'Mizuno',
    category: 'Sportswear',
    collection: 'sportswear',
    clothingType: 'Hoodies & Sweatshirts',
    price: 850,
    size: 'L',
    condition: 'Good',
    conditionNote:
      'Heather gray body with navy raglan sleeves and ribbed collar. Authentic vintage script graphic with light natural wear.',
    availability: 'In Stock',
    images: ['/images/mizuno-sweatshirt.png'],
    description:
      'Vintage Mizuno raglan crewneck sweatshirt featuring a heather gray fleece body, dark navy contrast sleeves, embroidered Runbird neck logo, and bold script chest graphic.',
    details: [
      'Authentic Mizuno neck tag',
      'Heather gray body with navy raglan sleeves',
      'Ribbed crew collar, cuffs, and waist hem',
      'Relaxed sporty fit',
      'One-of-one piece, exact garment pictured',
    ],
    measurements: {
      chest: '23 in',
      length: '26.5 in',
    },
    isNewArrival: true,
    isFeatured: true,
    createdAt: '2026-12-27T11:50:00Z',
  },
  {
    id: 'tv-nike-bp-001',
    sku: 'TV-SP-002',
    name: 'Nike Team Baseball Pants',
    slug: 'nike-team-baseball-pants',
    brand: 'Nike',
    category: 'Sportswear',
    collection: 'sportswear',
    clothingType: 'Bottoms',
    price: 650,
    size: 'S',
    condition: 'Good',
    conditionNote:
      'Clean white polyester body with royal blue Swoosh and side piping. Authentic Nike Team interior tag (Made in Vietnam).',
    availability: 'In Stock',
    images: [
      '/images/nike-baseball-pants.png',
      '/images/nike-baseball-pants-2.png',
    ],
    description:
      'Nike Team Engineered baseball pants in crisp white with contrast royal blue side striping and embroidered Swoosh. Snap waistband with belt loops.',
    details: [
      '100% polyester body and mesh',
      'Nike Team tag, Size S (Made in Vietnam)',
      'Double snap front closure with belt loops',
      'Royal blue embroidered Swoosh and side piping',
      'One-of-one piece, exact garment pictured',
    ],
    measurements: {
      waist: '28-30 in',
    },
    isNewArrival: true,
    isFeatured: true,
    createdAt: '2026-12-27T11:48:00Z',
  },
  {
    id: 'tv-champion-sh-001',
    sku: 'TV-SP-003',
    name: 'Champion Embroidered Logo Shorts',
    slug: 'champion-embroidered-logo-shorts',
    brand: 'Champion',
    category: 'Sportswear',
    collection: 'sportswear',
    clothingType: 'Bottoms',
    price: 380,
    size: 'M',
    condition: 'Good',
    conditionNote:
      'Soft washed black cotton with intact white drawstring and classic embroidered Champion C patch.',
    availability: 'In Stock',
    images: ['/images/champion-short.png'],
    description:
      'Relaxed everyday sweat shorts in black cotton jersey featuring an elastic waistband with contrast white drawstring and subtle Champion C logo at the hem.',
    details: [
      'Soft black cotton jersey',
      'Embroidered Champion C patch on left leg',
      'Elastic waistband with white drawstring',
      'One-of-one piece, exact garment pictured',
    ],
    measurements: {
      waist: '28-32 in',
    },
    isNewArrival: true,
    isFeatured: true,
    createdAt: '2026-12-27T11:46:00Z',
  },
  {
    id: 'tv-nike-sh-001',
    sku: 'TV-SP-004',
    name: 'Nike Black Mesh Athletic Shorts',
    slug: 'nike-black-mesh-athletic-shorts',
    brand: 'Nike',
    category: 'Sportswear',
    collection: 'sportswear',
    clothingType: 'Bottoms',
    price: 420,
    size: 'L',
    condition: 'Good',
    conditionNote:
      'Breathable black mesh fabric with crisp white embroidered Swoosh and intact internal drawcord.',
    availability: 'In Stock',
    images: ['/images/nike-short.png'],
    description:
      'Lightweight athletic basketball shorts crafted in breathable black mesh with contrast side panel texture and embroidered white Swoosh near the hem.',
    details: [
      'Breathable athletic mesh fabric',
      'Embroidered white Nike Swoosh',
      'Elastic waist with drawcord tie',
      'One-of-one piece, exact garment pictured',
    ],
    measurements: {
      waist: '30-34 in',
    },
    isNewArrival: true,
    isFeatured: true,
    createdAt: '2026-12-27T11:44:00Z',
  },
  {
    id: 'tv-black-tee-001',
    sku: 'TV-EW-001',
    name: 'Essential Black Crewneck Tee',
    slug: 'essential-black-crewneck-tee',
    brand: 'ThriftVille Curated',
    category: 'Everyday Wear',
    collection: 'everyday-wear',
    clothingType: 'T-Shirts',
    price: 200,
    size: 'M',
    condition: 'Excellent',
    conditionNote:
      'Clean matte black cotton fabric with intact collar ribbing and no visible stains or pinholes.',
    availability: 'In Stock',
    images: ['/images/black-shirt.png'],
    description:
      'Versatile everyday solid black crewneck t-shirt with a relaxed silhouette. Easy solo staple or layering base for outerwear.',
    details: [
      'Solid matte black cotton knit',
      'Classic crew neckline',
      'Clean everyday relaxed fit',
      'One-of-one piece, exact garment pictured',
    ],
    measurements: {
      chest: '21 in',
      length: '27 in',
    },
    isNewArrival: true,
    isFeatured: false,
    createdAt: '2026-12-27T11:40:00Z',
  },
];

