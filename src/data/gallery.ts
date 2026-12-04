export interface GalleryItem {
  id: string;
  title: string;
  category: 'Herbal Products' | 'Raw Materials' | 'Packaging & Stock' | 'Wholesale & Retail';
  caption: string;
  image: string;
  tall?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Botanical Harvest Flat-Lay',
    category: 'Raw Materials',
    caption: 'Fresh neem, tulsi, turmeric, and traditional Indian botanicals arranged for sorting.',
    image: '/images/about-botanicals.jpg',
    tall: true,
  },
  {
    id: 'gal-2',
    title: 'Wholesale Herbal Supply Room',
    category: 'Wholesale & Retail',
    caption: 'Bulk herbal sacks and wooden crates prepared for distributor and retailer dispatches.',
    image: '/images/wholesale-supply.jpg',
  },
  {
    id: 'gal-3',
    title: 'Golden Turmeric & Spices',
    category: 'Herbal Products',
    caption: 'Fresh rhizomes alongside vibrant, finely milled turmeric powder.',
    image: '/images/cat-turmeric.jpg',
  },
  {
    id: 'gal-4',
    title: 'Retail Apothecary Display',
    category: 'Packaging & Stock',
    caption: 'Clean glass jars and kraft pouches designed for everyday retail presentation.',
    image: '/images/retail-sales.jpg',
    tall: true,
  },
  {
    id: 'gal-5',
    title: 'Fresh Neem & Leaf Powder',
    category: 'Herbal Products',
    caption: 'Vibrant green neem leaves paired with fine neem herbal powder.',
    image: '/images/cat-neem.jpg',
  },
  {
    id: 'gal-6',
    title: 'Amla & Dried Segments',
    category: 'Raw Materials',
    caption: 'Whole Indian gooseberry beside sun-dried cuts and finely ground amla powder.',
    image: '/images/cat-amla.jpg',
  },
  {
    id: 'gal-7',
    title: 'Colourful Herbal Powders',
    category: 'Packaging & Stock',
    caption: 'Finely milled herbal powders displayed in traditional brass and terracotta bowls.',
    image: '/images/cat-powders.jpg',
    tall: true,
  },
  {
    id: 'gal-8',
    title: 'Assorted Raw Botanicals',
    category: 'Raw Materials',
    caption: 'Woven baskets of dried roots, barks, seeds, and botanical leaves.',
    image: '/images/cat-raw.jpg',
  },
  {
    id: 'gal-9',
    title: 'Tulsi & Aromatic Herbs',
    category: 'Herbal Products',
    caption: 'Fresh holy basil stems and dried tulsi leaves prepared with care.',
    image: '/images/cat-tulsi.jpg',
  },
];

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'sourcing-raw-botanicals',
    title: 'What to Look For When Sourcing Raw Herbal Materials in Bulk',
    category: 'Wholesale Insights',
    readTime: '4 min read',
    excerpt:
      'A practical checklist for retailers, formulators, and traders evaluating aroma, dryness, cleanliness, and batch consistency.',
    image: '/images/cat-raw.jpg',
    content: [
      'When purchasing herbal ingredients in wholesale quantities, visual cleanliness, moisture balance, and natural aroma are key indicators of proper post-harvest handling.',
      'Dried leaves such as neem and tulsi should retain a natural herbal colour rather than appearing overly faded or dusty. Whole roots and rhizomes like turmeric benefit from thorough cleaning and uniform drying before storage or milling.',
      'At Lakshmi Herbals, we focus on clear communication around product form—whether whole dried material, cut pieces, or finely milled powder—so wholesale buyers can plan packaging and processing confidently.',
    ],
  },
  {
    id: 'indian-herbal-staples',
    title: 'Four Timeless Indian Herbs: Neem, Amla, Turmeric & Tulsi',
    category: 'Botanical Heritage',
    readTime: '5 min read',
    excerpt:
      'Exploring why these four foundational botanicals remain staples across Indian households and herbal businesses.',
    image: '/images/about-botanicals.jpg',
    content: [
      'Across generations in India, neem, amla, turmeric, and tulsi have held a central place in everyday household traditions and botanical craft.',
      'Turmeric brings unmistakable golden colour and warmth; neem is valued for its crisp green bitterness; amla offers tangy richness in both fresh and dried forms; and tulsi brings a calming, unmistakable fragrance.',
      'Whether you are stocking retail shelves or sourcing raw ingredients for further preparation, understanding the distinct character of each herb helps match the right form to your customer needs.',
    ],
  },
  {
    id: 'storing-herbal-powders',
    title: 'Simple Practices for Storing Herbal Powders & Dried Leaves',
    category: 'Care & Storage',
    readTime: '3 min read',
    excerpt:
      'Keep your retail stock and home apothecary fresh by managing light, humidity, and airtight sealing.',
    image: '/images/retail-sales.jpg',
    content: [
      'Natural herbal powders and dried botanicals are sensitive to moisture, direct sunlight, and strong ambient odours.',
      'Store herbal products in clean, dry, airtight containers—such as amber glass jars or sealed food-grade pouches—away from heat sources and damp corners.',
      'For wholesale buyers holding larger stock, rotating inventory cleanly and keeping sacks elevated off the floor in a cool, ventilated space preserves aroma and texture effectively.',
    ],
  },
];

export const TESTIMONIALS_PLACEHOLDER = [
  {
    id: 'test-1',
    quote:
      '[Placeholder Testimonial] Replace this sample text with verified feedback from one of your wholesale or distributor partners regarding communication and bulk supply.',
    author: 'Wholesale Partner Name (Placeholder)',
    role: 'Retailer / Distributor — City',
    isPlaceholder: true,
  },
  {
    id: 'test-2',
    quote:
      '[Placeholder Testimonial] Replace this sample text with real customer feedback about your retail herbal powders, packaging, and service.',
    author: 'Retail Customer Name (Placeholder)',
    role: 'Retail Buyer — City',
    isPlaceholder: true,
  },
  {
    id: 'test-3',
    quote:
      '[Placeholder Testimonial] Replace this sample text with genuine feedback from a B2B client after completing a bulk herbal ingredient order.',
    author: 'Business Client Name (Placeholder)',
    role: 'Herbal Business — City',
    isPlaceholder: true,
  },
];
