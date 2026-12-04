import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/gallery';
import { BRAND_INFO } from '../utils/whatsapp';
import { SectionHeading, InstagramIcon } from './BotanicalDecor';

interface GallerySectionProps {
  limit?: number;
  showInstagramBanner?: boolean;
}

export function GallerySection({ limit, showInstagramBanner = true }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = [
    'All',
    'Herbal Products',
    'Raw Materials',
    'Packaging & Stock',
    'Wholesale & Retail',
  ];

  const baseItems = limit ? GALLERY_ITEMS.slice(0, limit) : GALLERY_ITEMS;
  const visibleItems =
    selectedCategory === 'All'
      ? baseItems
      : baseItems.filter((item) => item.category === selectedCategory);

  return (
    <section className="py-20 bg-[#F7F1E3] botanical-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visual Showcase"
          title="Herbal Gallery & Botanical Ingredients"
          subtitle="A glimpse into our herbal products, raw botanical materials, retail displays, and bulk wholesale preparations."
        />

        {/* Category Filter Tabs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-[#174D32] text-[#F7F1E3] shadow-md'
                  : 'bg-white text-[#174D32]/80 border border-[#174D32]/15 hover:border-[#39834B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-style Grid */}
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxItem(item);
                }
              }}
              className="group relative break-inside-avoid rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-xl border border-[#174D32]/10 cursor-pointer transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                  item.tall ? 'h-80 sm:h-96' : 'h-64'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F3522]/85 via-[#0F3522]/20 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                <div className="flex justify-end">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F1E3]/90 text-[#174D32] shadow">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <span className="inline-block rounded-full bg-[#E8B94F] px-3 py-0.5 text-[11px] font-semibold text-[#174D32] mb-2">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#F7F1E3]">{item.title}</h3>
                  <p className="text-xs text-[#F7F1E3]/85 mt-1">{item.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {limit && (
          <div className="mt-10 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#174D32] hover:bg-[#174D32] text-[#174D32] hover:text-[#F7F1E3] px-7 py-3 text-sm font-semibold transition-colors"
            >
              View Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Instagram Integration Banner */}
        {showInstagramBanner && (
          <div className="mt-14 rounded-3xl bg-gradient-to-r from-[#C66A45] via-[#d37b54] to-[#E8B94F] p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                <InstagramIcon className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/90">
                  Follow Our Botanical Updates
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                  {BRAND_INFO.instagramHandle} on Instagram
                </h3>
                <p className="text-sm text-white/90 mt-1">
                  Explore fresh herbal arrivals, raw ingredient highlights, and behind-the-scenes
                  packaging updates.
                </p>
              </div>
            </div>
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#174D32] hover:bg-[#0F3522] px-7 py-3.5 text-sm font-semibold text-[#F7F1E3] shadow-lg transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              Visit Instagram Profile
            </a>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div
            className="relative max-w-3xl w-full rounded-3xl overflow-hidden bg-[#F7F1E3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#174D32]/85 text-white hover:bg-[#174D32]"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-6">
              <span className="inline-block rounded-full bg-[#E8B94F]/30 px-3 py-1 text-xs font-semibold text-[#174D32] mb-2">
                {lightboxItem.category}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#174D32]">{lightboxItem.title}</h3>
              <p className="mt-1 text-sm text-[#174D32]/80">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
