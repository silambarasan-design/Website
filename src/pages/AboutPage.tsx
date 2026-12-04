import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Handshake, ShieldCheck, Globe } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { HowItWorks } from '../components/HowItWorks';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us | Lakshmi Herbals"
        description="Learn about Lakshmi Herbals — our commitment to natural herbal products, reliable wholesale supply, and attentive retail customer service."
      />

      <PageHero
        eyebrow="About Lakshmi Herbals"
        title="Rooted in Tradition. Built for Modern Herbal Supply."
        description="Lakshmi Herbals bridges traditional Indian botanical ingredients with dependable service for businesses, retailers, and households."
        breadcrumb="About Us"
      />

      <section className="py-20 bg-[#F7F1E3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#174D32]/10">
                <img
                  src="/images/about-botanicals.jpg"
                  alt="Assortment of fresh and dried Indian botanical herbs at Lakshmi Herbals"
                  className="w-full h-96 sm:h-[460px] object-cover"
                />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-[#174D32]/90 backdrop-blur-md p-5 text-[#F7F1E3]">
                  <p className="font-serif text-lg font-bold text-[#E8B94F]">
                    Nature&apos;s Goodness. Naturally Yours.
                  </p>
                  <p className="text-xs sm:text-sm text-[#F7F1E3]/85 mt-1">
                    Wholesale &amp; Retail Herbal Products | Natural Ingredients | Quality You Can
                    Trust
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block rounded-full bg-[#39834B]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#39834B]">
                Who We Are
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#174D32] leading-tight">
                Dedicated to Natural Ingredients &amp; Trustworthy Service
              </h2>
              <p className="text-[#174D32]/82 leading-relaxed">
                At Lakshmi Herbals, we focus on supplying natural herbal products and raw botanical
                ingredients—ranging from neem, amla, turmeric, and tulsi to finely milled herbal
                powders and whole dried plant materials.
              </p>
              <p className="text-[#174D32]/82 leading-relaxed">
                Whether you are an individual shopper looking for familiar household botanicals or a
                distributor, retailer, or manufacturer sourcing ingredients in bulk, we emphasize
                clear communication, careful handling, and responsive enquiry support.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: Leaf,
                    title: 'Natural Botanicals',
                    text: 'Wide selection of herbs, roots, leaves, spices, and herbal powders.',
                  },
                  {
                    icon: Handshake,
                    title: 'B2B & Retail Ready',
                    text: 'Structured to support both bulk wholesale orders and individual buyers.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Transparent Process',
                    text: 'Honest product information without exaggerated claims or hidden terms.',
                  },
                  {
                    icon: Globe,
                    title: 'Direct Communication',
                    text: 'Fast responses via phone, WhatsApp, email, and Instagram.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white p-5 border border-[#174D32]/10 shadow-sm"
                    >
                      <Icon className="w-6 h-6 text-[#39834B] mb-2.5" />
                      <h3 className="font-serif font-bold text-[#174D32]">{item.title}</h3>
                      <p className="text-xs text-[#174D32]/75 mt-1 leading-relaxed">{item.text}</p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#174D32] hover:bg-[#39834B] px-7 py-3.5 text-sm font-semibold text-[#F7F1E3] transition-colors"
                >
                  Explore Products
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#174D32] px-7 py-3.5 text-sm font-semibold text-[#174D32] hover:bg-[#174D32] hover:text-[#F7F1E3] transition-colors"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <HowItWorks />
    </>
  );
}
