export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  image: string;
  accentColor: string;
  tag: string;
  availability: ('Wholesale' | 'Retail')[];
}

/**
 * Editable Product Categories for Lakshmi Herbals.
 * Update names, descriptions, or images here before publishing.
 */
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'neem',
    slug: 'neem-products',
    name: 'Neem Products',
    shortDescription:
      'Carefully sourced neem leaves, bark, and fine neem herbal powders suited for retail and bulk requirements.',
    image: '/images/cat-neem.jpg',
    accentColor: '#39834B',
    tag: 'Botanical Classic',
    availability: ['Wholesale', 'Retail'],
  },
  {
    id: 'amla',
    slug: 'amla-products',
    name: 'Amla Products',
    shortDescription:
      'Sun-dried Indian gooseberry segments, whole dried amla, and fine herbal powders for personal and business use.',
    image: '/images/cat-amla.jpg',
    accentColor: '#9BBF82',
    tag: 'Traditional Herb',
    availability: ['Wholesale', 'Retail'],
  },
  {
    id: 'turmeric',
    slug: 'turmeric-spices',
    name: 'Turmeric & Spices',
    shortDescription:
      'Vibrant turmeric roots, aromatic herbal spices, and finely milled turmeric powders for household and commercial buyers.',
    image: '/images/cat-turmeric.jpg',
    accentColor: '#E8B94F',
    tag: 'Golden Heritage',
    availability: ['Wholesale', 'Retail'],
  },
  {
    id: 'tulsi',
    slug: 'tulsi-herbs',
    name: 'Tulsi & Herbs',
    shortDescription:
      'Fragrant dried tulsi leaves and selected traditional Indian herbs prepared for everyday wellness and bulk supply.',
    image: '/images/cat-tulsi.jpg',
    accentColor: '#174D32',
    tag: 'Sacred Botanical',
    availability: ['Wholesale', 'Retail'],
  },
  {
    id: 'raw',
    slug: 'raw-herbal-materials',
    name: 'Raw Herbal Materials',
    shortDescription:
      'Unprocessed dried roots, barks, seeds, dried blossoms, and whole botanicals supplied for manufacturers and traders.',
    image: '/images/cat-raw.jpg',
    accentColor: '#C66A45',
    tag: 'Bulk Raw Material',
    availability: ['Wholesale', 'Retail'],
  },
  {
    id: 'powders',
    slug: 'herbal-powders',
    name: 'Herbal Powders',
    shortDescription:
      'Cleanly processed single-herb and traditional botanical powders packed for retail customers and wholesale distributors.',
    image: '/images/cat-powders.jpg',
    accentColor: '#39834B',
    tag: 'Fine Milled',
    availability: ['Wholesale', 'Retail'],
  },
];
