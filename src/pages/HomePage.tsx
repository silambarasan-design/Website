import { SeoHead } from '../components/SeoHead';
import { HeroSection } from '../components/HeroSection';
import { BusinessCategories } from '../components/BusinessCategories';
import { ProductCategories } from '../components/ProductCategories';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { WholesaleSection } from '../components/WholesaleSection';
import { HowItWorks } from '../components/HowItWorks';
import { GallerySection } from '../components/GallerySection';
import { Testimonials } from '../components/Testimonials';
import { ContactSection } from '../components/ContactSection';
import { HERBAL_PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/BotanicalDecor';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function HomePage() {
  const featuredProducts = HERBAL_PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      <SeoHead
        title="Lakshmi Herbals | Nature's Goodness. Naturally Yours."
        description="Discover natural herbal products, raw herbal materials, neem, amla, turmeric, and tulsi at Lakshmi Herbals. Serving wholesale buyers, retailers, and individual customers."
      />

      {/* Section B: Hero Section */}
      <HeroSection />

      {/* Section C: Business Categories */}
      <BusinessCategories />

      {/* Section D: Product Categories */}
      <ProductCategories />

      {/* Featured Enquiries Strip (Product cards with direct WhatsApp buttons) */}
      <section className="py-16 bg-[#F7F1E3] border-y border-[#174D32]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Quick Enquiry Highlights"
              title="Popular Herbal Offerings"
              subtitle="Send a direct WhatsApp or quote enquiry on any featured product below."
              centered={false}
            />
            <Link
              to="/products"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#174D32] hover:bg-[#39834B] px-6 py-3 text-sm font-semibold text-[#F7F1E3] transition-colors"
            >
              Search All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section E: Why Choose Us */}
      <WhyChooseUs />

      {/* Section F: Wholesale Section */}
      <WholesaleSection />

      {/* Section G: How It Works */}
      <HowItWorks />

      {/* Section H: Gallery */}
      <GallerySection limit={6} showInstagramBanner />

      {/* Section I: Testimonials */}
      <Testimonials />

      {/* Section J: Contact Section */}
      <ContactSection />
    </>
  );
}
