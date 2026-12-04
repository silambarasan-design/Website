import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { BotanicalSprigSvg } from './BotanicalDecor';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function WholesaleSection() {
  return (
    <section className="relative py-20 bg-[#174D32] text-[#F7F1E3] overflow-hidden botanical-pattern-dark">
      <BotanicalSprigSvg className="pointer-events-none absolute -right-12 -bottom-12 w-72 h-72 text-[#E8B94F]/15" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8B94F]/20 border border-[#E8B94F]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E8B94F]">
              B2B &amp; Wholesale Supply
            </span>
            <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#F7F1E3]">
              Your Trusted Partner for Herbal Wholesale Supply.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#F7F1E3]/85 leading-relaxed max-w-2xl">
              Whether you are a retailer, distributor, manufacturer or business owner, Lakshmi
              Herbals welcomes wholesale enquiries for herbal products and natural ingredients.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-[#F7F1E3]/90">
              {[
                'Bulk herbal powders & whole botanicals',
                'Raw herbal materials for trade & formulation',
                'Flexible enquiry-based quantity coordination',
                'Direct WhatsApp & phone business support',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#E8B94F] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact?type=Wholesale"
                className="inline-flex items-center gap-2 rounded-full bg-[#E8B94F] hover:bg-[#f2c664] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#174D32] shadow-lg transition-colors"
              >
                Request Wholesale Pricing
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hello Lakshmi Herbals! I would like to request wholesale pricing and discuss bulk herbal supply.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#9BBF82]/60 hover:bg-[#39834B] hover:border-[#39834B] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F7F1E3] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp B2B Desk
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#E8B94F]/30 shadow-2xl">
              <img
                src="/images/wholesale-supply.jpg"
                alt="Bulk herbal ingredients and wholesale sacks at Lakshmi Herbals"
                loading="lazy"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F3522]/95 via-[#0F3522]/70 to-transparent p-6">
                <p className="text-xs uppercase tracking-widest text-[#E8B94F] font-semibold">
                  Dedicated Wholesale Desk
                </p>
                <p className="mt-1 text-sm text-[#F7F1E3]/90">
                  Share your product list &amp; quantities for prompt quotation and dispatch details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
