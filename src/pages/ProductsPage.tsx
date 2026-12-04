import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, X, SlidersHorizontal, MessageCircle, Leaf } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { ProductCard } from '../components/ProductCard';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { HERBAL_PRODUCTS } from '../data/products';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [supplyFilter, setSupplyFilter] = useState<'All' | 'Wholesale' | 'Retail'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    setSelectedCategory(paramCat);
  }, [searchParams]);

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HERBAL_PRODUCTS.filter((product) => {
      const matchesCat = selectedCategory === 'all' || product.categoryId === selectedCategory;
      const matchesSupply =
        supplyFilter === 'All' || product.availableFor.includes(supplyFilter);
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.categoryName.toLowerCase().includes(q) ||
        product.form.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCat && matchesSupply && matchesSearch;
    });
  }, [selectedCategory, supplyFilter, searchQuery]);

  const resetFilters = () => {
    setSearchQuery('');
    setSupplyFilter('All');
    handleCategoryChange('all');
  };

  return (
    <>
      <SeoHead
        title="Herbal Products Catalogue | Lakshmi Herbals"
        description="Browse and search Lakshmi Herbals products across Neem, Amla, Turmeric & Spices, Tulsi & Herbs, Raw Herbal Materials, and Herbal Powders."
      />

      <PageHero
        eyebrow="Enquiry-Based Catalogue"
        title="Our Herbal Products & Natural Ingredients"
        description="Filter by botanical category or search for specific herbs, powders, and raw materials. Enquire directly via WhatsApp or our quote form."
        breadcrumb="Products"
      />

      <section className="py-14 bg-[#F7F1E3] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Filter Control Panel */}
          <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-[#174D32]/10 space-y-6">
            <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
              {/* Search Bar */}
              <div className="relative flex-1 max-w-xl">
                <Search className="w-5 h-5 text-[#174D32]/50 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search herbs, powders, neem, turmeric, tulsi, raw materials..."
                  aria-label="Search herbal products"
                  className="w-full rounded-full border border-[#174D32]/20 bg-[#FBF8F0] pl-12 pr-10 py-3 text-sm text-[#174D32] placeholder:text-[#174D32]/45 focus:border-[#39834B] focus:outline-none focus:ring-2 focus:ring-[#39834B]/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#174D32]/50 hover:text-[#174D32]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Supply Type Toggle */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174D32]/70 mr-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Supply:
                </span>
                {(['All', 'Wholesale', 'Retail'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSupplyFilter(mode)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      supplyFilter === mode
                        ? 'bg-[#E8B94F] text-[#174D32] shadow-sm'
                        : 'bg-[#F7F1E3] text-[#174D32]/80 hover:bg-[#9BBF82]/25'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#174D32]/10">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#174D32] text-[#F7F1E3] shadow'
                    : 'bg-[#FBF8F0] text-[#174D32]/85 border border-[#174D32]/15 hover:border-[#39834B]'
                }`}
              >
                All Categories ({HERBAL_PRODUCTS.length})
              </button>

              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#174D32] text-[#F7F1E3] shadow'
                      : 'bg-[#FBF8F0] text-[#174D32]/85 border border-[#174D32]/15 hover:border-[#39834B]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count & Info */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#174D32]/80">
            <p>
              Showing <strong className="text-[#174D32]">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
              {selectedCategory !== 'all' && (
                <>
                  {' '}
                  in{' '}
                  <strong>
                    {PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory)?.name}
                  </strong>
                </>
              )}
            </p>
            <p className="text-xs text-[#174D32]/65">
              Looking for a herb not listed here? Contact us for custom sourcing enquiries.
            </p>
          </div>

          {/* Product Grid or Empty State */}
          {filteredProducts.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl bg-white p-12 text-center border border-[#174D32]/10 shadow-sm max-w-xl mx-auto">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#39834B]/15 text-[#39834B] mb-4">
                <Leaf className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#174D32]">
                No Matching Products Found
              </h3>
              <p className="mt-2 text-sm text-[#174D32]/75">
                Try clearing your search or filters, or ask our team directly—we frequently source
                additional herbs and raw botanicals on enquiry.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-full bg-[#174D32] hover:bg-[#39834B] px-6 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Lakshmi Herbals! I am looking for "${searchQuery || 'specific herbal products'}". Is it available?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] px-6 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          )}

          {/* Custom Sourcing Callout */}
          <div className="mt-14 rounded-3xl bg-[#174D32] p-8 sm:p-10 text-[#F7F1E3] flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#E8B94F]">
                Need Bulk Quantities or Additional Herbal Items?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#F7F1E3]/85 max-w-2xl">
                Share your complete requirement list with us and our team will confirm current stock,
                available forms, and pricing directly.
              </p>
            </div>
            <Link
              to="/contact?type=Wholesale"
              className="shrink-0 rounded-full bg-[#E8B94F] hover:bg-[#f2c664] px-7 py-3.5 text-sm font-semibold text-[#174D32] shadow-lg transition-colors"
            >
              Request Custom Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
