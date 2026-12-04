import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Building2, ShoppingBag } from 'lucide-react';
import { BotanicalLeafSvg } from './BotanicalDecor';

export function HeroSection() {
  return (
    <section className="relative min-h-[84vh] flex items-center overflow-hidden bg-[#0F3522]">
      {/* Full-width botanical background photography */}
      <img
        src="/images/hero-herbs.jpg"
        alt="Fresh Indian herbs including neem, tulsi, turmeric, and amla in a traditional botanical setting"
        className="absolute inset-0 h-full w-full object-cover object-center scale-105 transition-transform duration-1000"
      />

      {/* Rich layered dark green + warm botanical gradient overlay for crisp legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F3522]/95 via-[#174D32]/85 to-[#174D32]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F3522]/80 via-transparent to-[#0F3522]/40" />

      {/* Subtle floating animated botanical leaves */}
      <BotanicalLeafSvg className="pointer-events-none hidden md:block absolute top-14 right-[14%] w-16 h-16 text-[#E8B94F]/45 animate-float-slow" />
      <BotanicalLeafSvg className="pointer-events-none hidden lg:block absolute bottom-20 right-[8%] w-24 h-24 text-[#9BBF82]/35 animate-float-reverse rotate-45" />
      <BotanicalLeafSvg className="pointer-events-none hidden md:block absolute top-1/3 right-[34%] w-12 h-12 text-[#E8B94F]/30 animate-float-reverse -rotate-12" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow Pill */}
          <div className="animate-fade-in-up inline-flex flex-wrap items-center gap-2 rounded-full bg-[#E8B94F]/15 border border-[#E8B94F]/40 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#E8B94F] backdrop-blur-sm mb-6">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Nature&apos;s Goodness. Naturally Yours.</span>
          </div>

          {/* Main Headline */}
          <h1 className="animate-fade-in-up-delay-1 font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-bold text-[#F7F1E3] leading-[1.12] tracking-tight">
            Bringing Nature&apos;s Finest Herbs to Your{' '}
            <span className="text-[#E8B94F] italic font-semibold">Business &amp; Home.</span>
          </h1>

          {/* Description */}
          <p className="animate-fade-in-up-delay-2 mt-6 text-base sm:text-lg text-[#F7F1E3]/88 leading-relaxed max-w-xl">
            Discover a wide range of herbal products and natural ingredients at Lakshmi Herbals. We
            serve wholesale buyers, retailers and individual customers with a focus on quality,
            reliability and customer satisfaction.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up-delay-3 mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E8B94F] to-[#dfa933] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#174D32] shadow-xl hover:shadow-2xl hover:brightness-105 transition-all duration-300"
            >
              Explore Our Products
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/wholesale"
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#9BBF82]/70 bg-[#174D32]/60 hover:bg-[#39834B] hover:border-[#39834B] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#F7F1E3] backdrop-blur-sm transition-all duration-300"
            >
              Wholesale Enquiry
            </Link>
          </div>

          {/* Highlighted Capability Pills */}
          <div className="animate-fade-in-up-delay-3 mt-10 pt-8 border-t border-[#F7F1E3]/15 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl">
            <div className="flex items-center gap-2.5 text-sm text-[#F7F1E3]/90">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#39834B]/40 text-[#E8B94F]">
                <Building2 className="w-4 h-4" />
              </div>
              <span>Wholesale &amp; Bulk Supply</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#F7F1E3]/90">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C66A45]/40 text-[#E8B94F]">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <span>Retail Sales</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#F7F1E3]/90">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E8B94F]/25 text-[#E8B94F]">
                <Sparkles className="w-4 h-4" />
              </div>
              <span>Natural Raw Materials</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
