import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';
import { SectionHeading } from './BotanicalDecor';

export function ProductCategories() {
  return (
    <section className="py-20 bg-[#FBF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Product Categories"
          title="Pure Botanical Ranges for Every Need"
          subtitle="Explore our core herbal categories—available for both individual retail enquiries and bulk wholesale supply."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {PRODUCT_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group flex flex-col rounded-3xl bg-white border border-[#174D32]/10 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1"
            >
              <Link to={`/products?category=${category.id}`} className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F3522]/60 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-[#F7F1E3]/95 px-3 py-1 text-xs font-semibold text-[#174D32] shadow-sm">
                  {category.tag}
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#E8B94F] bg-[#0F3522]/75 px-3 py-1 rounded-full backdrop-blur-sm">
                    {category.availability.join(' • ')}
                  </span>
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-2xl font-bold text-[#174D32] group-hover:text-[#39834B] transition-colors">
                  <Link to={`/products?category=${category.id}`}>{category.name}</Link>
                </h3>
                <p className="mt-2.5 text-sm text-[#174D32]/78 leading-relaxed flex-1">
                  {category.shortDescription}
                </p>

                <div className="mt-5 pt-4 border-t border-[#174D32]/10 flex items-center justify-between gap-3">
                  <Link
                    to={`/products?category=${category.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D32] hover:text-[#39834B] transition-colors"
                  >
                    View Range
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={buildProductWhatsAppUrl(category.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#39834B]/10 hover:bg-[#25D366] text-[#174D32] hover:text-white px-3.5 py-2 text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Enquire
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-xs text-[#174D32]/65 mb-4">
            Product availability and pack formats are confirmed directly upon enquiry.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-[#174D32] hover:bg-[#39834B] px-8 py-3.5 text-sm font-semibold text-[#F7F1E3] shadow-md transition-colors"
          >
            Browse Full Product Catalogue
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
