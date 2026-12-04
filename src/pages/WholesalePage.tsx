import { Package, Building2, Layers, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { WholesaleSection } from '../components/WholesaleSection';
import { HowItWorks } from '../components/HowItWorks';
import { ContactForm } from '../components/ContactForm';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function WholesalePage() {
  return (
    <>
      <SeoHead
        title="Wholesale Herbal Supply & Bulk Orders | Lakshmi Herbals"
        description="Partner with Lakshmi Herbals for bulk herbal products, raw botanical materials, and wholesale ingredient supply for retailers, distributors, and manufacturers."
      />

      <PageHero
        eyebrow="Wholesale & B2B Supply"
        title="Bulk Herbal Products & Natural Ingredients for Your Business"
        description="Supplying retailers, distributors, herbal practitioners, and manufacturers with reliable enquiry-based wholesale fulfilment."
        breadcrumb="Wholesale"
      />

      {/* Who We Serve */}
      <section className="py-16 bg-[#F7F1E3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                icon: Building2,
                title: 'Retailers & Herbal Stores',
                text: 'Keep your shelves stocked with popular herbal powders, spices, and dried leaves in consistent quality.',
              },
              {
                icon: Layers,
                title: 'Distributors & Traders',
                text: 'Discuss volume requirements, recurring orders, and multi-category herbal consignments directly with our desk.',
              },
              {
                icon: Package,
                title: 'Manufacturers & Formulators',
                text: 'Source whole dried botanicals, cut roots, barks, and milled powders as raw herbal materials.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-3xl bg-white p-7 border border-[#174D32]/10 shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#174D32] text-[#E8B94F] mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="font-serif text-xl font-bold text-[#174D32]">{card.title}</h2>
                  <p className="mt-2.5 text-sm text-[#174D32]/80 leading-relaxed">{card.text}</p>
                </div>
              );
            })}
          </div>

          {/* Categories Available for Bulk */}
          <div className="mt-12 rounded-3xl bg-[#FBF8F0] p-8 border border-[#174D32]/10">
            <h2 className="font-serif text-2xl font-bold text-[#174D32]">
              Categories Open for Wholesale Enquiries
            </h2>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {PRODUCT_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-2xl bg-white p-4 border border-[#174D32]/10 text-center shadow-sm"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-24 object-cover rounded-xl mb-3"
                    loading="lazy"
                  />
                  <div className="text-xs font-semibold text-[#174D32]">{cat.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WholesaleSection />
      <HowItWorks />

      {/* Embedded Wholesale Enquiry Form */}
      <section className="py-20 bg-[#F7F1E3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-[#E8B94F]/25 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#174D32]">
              B2B Quote Form
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-[#174D32]">
              Request Wholesale Pricing
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#174D32]/80">
              Tell us which products and bulk quantities you need, or chat instantly on WhatsApp.
            </p>
            <div className="mt-4">
              <a
                href={buildWhatsAppUrl(
                  'Hello Lakshmi Herbals! I would like to submit a wholesale bulk enquiry.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] px-6 py-2.5 text-sm font-semibold text-white shadow transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Instant Wholesale WhatsApp
              </a>
            </div>
          </div>

          <ContactForm defaultEnquiryType="Wholesale" />
        </div>
      </section>
    </>
  );
}
