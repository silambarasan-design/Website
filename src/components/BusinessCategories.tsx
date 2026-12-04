import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck, Store } from 'lucide-react';
import { SectionHeading } from './BotanicalDecor';

export function BusinessCategories() {
  return (
    <section className="py-20 bg-[#F7F1E3] botanical-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Business Categories"
          title="Serving Both Wholesale Buyers & Individual Homes"
          subtitle="Whether you need bulk raw herbal materials for your enterprise or natural herbal products for everyday retail needs, Lakshmi Herbals is equipped to serve you."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Wholesale Supply Card */}
          <div className="group relative rounded-3xl overflow-hidden bg-[#174D32] shadow-xl hover:shadow-2xl transition-all duration-500">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src="/images/wholesale-supply.jpg"
                alt="Wholesale herbal products and bulk botanical ingredients supply"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-8 sm:p-9 bg-gradient-to-b from-[#174D32] to-[#0F3522] text-[#F7F1E3]">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E8B94F]/20 px-3.5 py-1 text-xs font-semibold text-[#E8B94F] mb-4">
                <PackageCheck className="w-4 h-4" />
                B2B &amp; Bulk Orders
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F7F1E3]">
                Wholesale Supply
              </h3>
              <p className="mt-3 text-[#F7F1E3]/85 leading-relaxed">
                Bulk herbal products and ingredient supply for retailers, distributors and
                businesses. Direct enquiry support for tailored quantities and dependable
                fulfilment.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/wholesale"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8B94F] hover:bg-[#f2c664] px-6 py-3 text-sm font-semibold text-[#174D32] transition-colors"
                >
                  Explore Wholesale
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact?type=Wholesale"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F7F1E3]/30 hover:border-[#E8B94F] px-5 py-3 text-sm font-semibold text-[#F7F1E3] hover:text-[#E8B94F] transition-colors"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          </div>

          {/* Retail Sales Card */}
          <div className="group relative rounded-3xl overflow-hidden bg-white shadow-xl hover:shadow-2xl border border-[#174D32]/10 transition-all duration-500">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src="/images/retail-sales.jpg"
                alt="Retail herbal products and natural botanical packs for everyday purchasing"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-8 sm:p-9 bg-[#FBF8F0]">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#C66A45]/15 px-3.5 py-1 text-xs font-semibold text-[#C66A45] mb-4">
                <Store className="w-4 h-4" />
                Direct Customer Purchases
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#174D32]">
                Retail Sales
              </h3>
              <p className="mt-3 text-[#174D32]/80 leading-relaxed">
                Herbal products for individual customers and everyday purchasing needs. Easily
                browse categories, ask questions on WhatsApp, and place direct retail enquiries.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/retail"
                  className="inline-flex items-center gap-2 rounded-full bg-[#39834B] hover:bg-[#174D32] px-6 py-3 text-sm font-semibold text-white transition-colors"
                >
                  Explore Retail Range
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-[#174D32]/25 hover:border-[#39834B] px-5 py-3 text-sm font-semibold text-[#174D32] transition-colors"
                >
                  Browse Catalogue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
