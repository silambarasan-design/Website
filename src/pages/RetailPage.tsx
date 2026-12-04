import { Link } from 'react-router-dom';
import { ShoppingBag, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { ProductCard } from '../components/ProductCard';
import { ContactForm } from '../components/ContactForm';
import { HERBAL_PRODUCTS } from '../data/products';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function RetailPage() {
  const retailProducts = HERBAL_PRODUCTS.filter((p) => p.availableFor.includes('Retail'));

  return (
    <>
      <SeoHead
        title="Retail Herbal Products | Lakshmi Herbals"
        description="Explore herbal products for individual customers and everyday household needs at Lakshmi Herbals. Enquire directly on WhatsApp or via our retail form."
      />

      <PageHero
        eyebrow="Retail Sales"
        title="Everyday Natural Herbs for Your Home"
        description="Thoughtfully prepared herbal powders, dried leaves, and spices for individual customers with convenient WhatsApp ordering support."
        breadcrumb="Retail"
      />

      {/* Retail Overview Banner */}
      <section className="py-16 bg-[#F7F1E3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl bg-white p-7 sm:p-10 shadow-xl border border-[#174D32]/10">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl">
              <img
                src="/images/retail-sales.jpg"
                alt="Lakshmi Herbals retail counter with amber jars and herbal packs"
                className="w-full h-72 sm:h-96 object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#C66A45]/15 px-3.5 py-1 text-xs font-semibold text-[#C66A45]">
                <ShoppingBag className="w-4 h-4" />
                Direct Customer Purchases
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#174D32]">
                Simple, Friendly Retail Enquiries
              </h2>
              <p className="text-[#174D32]/80 leading-relaxed">
                Looking for neem powder, amla, turmeric, or dried tulsi leaves for personal or
                family use? Browse our retail-available range below and send a quick WhatsApp
                message to confirm pack sizes, availability, and dispatch.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Lakshmi Herbals! I would like to place a retail enquiry for home use.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] px-6 py-3 text-sm font-semibold text-white shadow transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order via WhatsApp
                </a>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-[#174D32]/25 hover:border-[#174D32] px-6 py-3 text-sm font-semibold text-[#174D32] transition-colors"
                >
                  Filter Full Catalogue
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Retail Product Grid */}
          <div className="mt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#39834B]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Available for Retail
                </span>
                <h2 className="font-serif text-3xl font-bold text-[#174D32] mt-1">
                  Retail Herbal Selection
                </h2>
              </div>
              <p className="text-sm text-[#174D32]/75">
                Showing {retailProducts.length} items open for individual enquiries
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {retailProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Retail Enquiry Form */}
      <section className="py-16 bg-[#FBF8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl font-bold text-[#174D32]">
              Retail Customer Enquiry
            </h2>
            <p className="mt-2 text-sm text-[#174D32]/80">
              Send your retail list and our team will get back to you promptly.
            </p>
          </div>
          <ContactForm defaultEnquiryType="Retail" />
        </div>
      </section>
    </>
  );
}
