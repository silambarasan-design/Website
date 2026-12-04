export interface HerbalProduct {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  form: string;
  description: string;
  image: string;
  availableFor: ('Wholesale' | 'Retail')[];
  featured?: boolean;
}

/**
 * Editable Herbal Product Catalogue.
 * Add, remove, or edit items below to match your confirmed inventory.
 * Note: Prices and specifications are intentionally omitted — customers enquire directly.
 */
export const HERBAL_PRODUCTS: HerbalProduct[] = [
  {
    id: 'neem-leaf-powder',
    name: 'Neem Leaf Powder',
    categoryId: 'neem',
    categoryName: 'Neem Products',
    form: 'Fine Powder',
    description:
      'Finely ground dried neem leaves prepared for everyday retail use as well as bulk wholesale orders.',
    image: '/images/cat-neem.jpg',
    availableFor: ['Wholesale', 'Retail'],
    featured: true,
  },
  {
    id: 'dried-neem-leaves',
    name: 'Dried Whole Neem Leaves',
    categoryId: 'neem',
    categoryName: 'Neem Products',
    form: 'Whole Dried Leaf',
    description:
      'Cleaned and shade-dried neem leaves suitable for herbal formulations, retail packs, and bulk supply.',
    image: '/images/cat-neem.jpg',
    availableFor: ['Wholesale', 'Retail'],
  },
  {
    id: 'neem-bark-cuts',
    name: 'Neem Bark Pieces',
    categoryId: 'neem',
    categoryName: 'Neem Products',
    form: 'Raw Cut Bark',
    description:
      'Carefully sorted neem bark cuts offered as a natural raw herbal material for wholesale and trade buyers.',
    image: '/images/cat-raw.jpg',
    availableFor: ['Wholesale'],
  },
  {
    id: 'amla-powder',
    name: 'Amla Herbal Powder',
    categoryId: 'amla',
    categoryName: 'Amla Products',
    form: 'Fine Powder',
    description:
      'Smoothly milled Indian gooseberry powder available for retail consumers and wholesale packaging.',
    image: '/images/cat-amla.jpg',
    availableFor: ['Wholesale', 'Retail'],
    featured: true,
  },
  {
    id: 'dried-amla-segments',
    name: 'Sun-Dried Amla Segments',
    categoryId: 'amla',
    categoryName: 'Amla Products',
    form: 'Dried Fruit Cuts',
    description:
      'Deseeded and dried amla pieces ideal for herbal traders, processors, and household pantry storage.',
    image: '/images/cat-amla.jpg',
    availableFor: ['Wholesale', 'Retail'],
  },
  {
    id: 'turmeric-powder',
    name: 'Golden Turmeric Powder',
    categoryId: 'turmeric',
    categoryName: 'Turmeric & Spices',
    form: 'Fine Powder',
    description:
      'Richly coloured turmeric powder sourced for vibrant aroma and consistent colour across retail and bulk packs.',
    image: '/images/cat-turmeric.jpg',
    availableFor: ['Wholesale', 'Retail'],
    featured: true,
  },
  {
    id: 'whole-turmeric-rhizomes',
    name: 'Whole Dried Turmeric Fingers',
    categoryId: 'turmeric',
    categoryName: 'Turmeric & Spices',
    form: 'Whole Rhizome',
    description:
      'Whole dried turmeric fingers selected for spice merchants, mills, and bulk wholesale supply.',
    image: '/images/cat-turmeric.jpg',
    availableFor: ['Wholesale', 'Retail'],
  },
  {
    id: 'tulsi-leaf-powder',
    name: 'Tulsi Leaf Powder',
    categoryId: 'tulsi',
    categoryName: 'Tulsi & Herbs',
    form: 'Fine Powder',
    description:
      'Aromatic dried holy basil leaves milled cleanly for retail wellness routines and commercial supply.',
    image: '/images/cat-tulsi.jpg',
    availableFor: ['Wholesale', 'Retail'],
    featured: true,
  },
  {
    id: 'dried-tulsi-leaves',
    name: 'Dried Tulsi Leaves',
    categoryId: 'tulsi',
    categoryName: 'Tulsi & Herbs',
    form: 'Whole / Crushed Leaf',
    description:
      'Gently dried tulsi leaves suited for herbal infusions, retail pouches, and bulk ingredient buyers.',
    image: '/images/cat-tulsi.jpg',
    availableFor: ['Wholesale', 'Retail'],
  },
  {
    id: 'raw-herbal-roots-barks',
    name: 'Assorted Raw Roots & Barks',
    categoryId: 'raw',
    categoryName: 'Raw Herbal Materials',
    form: 'Raw Botanicals',
    description:
      'Cleaned raw roots, dried barks, and traditional botanical ingredients supplied on order for B2B enquiries.',
    image: '/images/cat-raw.jpg',
    availableFor: ['Wholesale'],
    featured: true,
  },
  {
    id: 'dried-botanical-flowers',
    name: 'Dried Botanical Flowers & Seeds',
    categoryId: 'raw',
    categoryName: 'Raw Herbal Materials',
    form: 'Whole Dried Material',
    description:
      'Selected dried herbal blossoms and botanical seeds available in retail packs or bulk wholesale quantities.',
    image: '/images/about-botanicals.jpg',
    availableFor: ['Wholesale', 'Retail'],
  },
  {
    id: 'botanical-powder-range',
    name: 'Traditional Herbal Powder Assortment',
    categoryId: 'powders',
    categoryName: 'Herbal Powders',
    form: 'Fine Powder',
    description:
      'A versatile collection of finely milled Indian herbal powders prepared for retail shelves and bulk distributors.',
    image: '/images/cat-powders.jpg',
    availableFor: ['Wholesale', 'Retail'],
    featured: true,
  },
];
