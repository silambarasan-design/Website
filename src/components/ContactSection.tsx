import { Phone, Mail, MessageCircle } from 'lucide-react';
import { ContactForm } from './ContactForm';
import { SectionHeading, InstagramIcon } from './BotanicalDecor';
import { BRAND_INFO, buildWhatsAppUrl } from '../utils/whatsapp';

interface ContactSectionProps {
  defaultEnquiryType?: 'Wholesale' | 'Retail' | 'General';
  defaultProduct?: string;
}

export function ContactSection({
  defaultEnquiryType = 'Wholesale',
  defaultProduct = '',
}: ContactSectionProps) {
  return (
    <section id="contact-section" className="py-20 bg-[#F7F1E3] botanical-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's Connect With Nature"
          subtitle="Contact Lakshmi Herbals for product information, wholesale enquiries and retail purchases."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#174D32] p-8 text-[#F7F1E3] shadow-xl">
              <h3 className="font-serif text-2xl font-bold text-[#E8B94F]">
                Direct Contact Channels
              </h3>
              <p className="mt-2 text-sm text-[#F7F1E3]/80 leading-relaxed">
                Reach out to us directly by phone, WhatsApp, email, or Instagram for prompt updates
                on stock, bulk enquiries, and retail orders.
              </p>

              <div className="mt-7 space-y-5">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="flex items-center gap-4 rounded-2xl bg-[#F7F1E3]/10 hover:bg-[#F7F1E3]/15 p-4 transition-colors"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8B94F] text-[#174D32]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#9BBF82]">Phone</div>
                    <div className="text-lg font-semibold text-[#F7F1E3]">
                      {BRAND_INFO.phoneDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={BRAND_INFO.emailHref}
                  className="flex items-center gap-4 rounded-2xl bg-[#F7F1E3]/10 hover:bg-[#F7F1E3]/15 p-4 transition-colors"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#39834B] text-white">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-[#9BBF82]">Email</div>
                    <div className="text-sm sm:text-base font-semibold text-[#F7F1E3] break-all">
                      {BRAND_INFO.email}
                    </div>
                  </div>
                </a>

                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl bg-[#F7F1E3]/10 hover:bg-[#F7F1E3]/15 p-4 transition-colors"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C66A45] text-white">
                    <InstagramIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#9BBF82]">Instagram</div>
                    <div className="text-base font-semibold text-[#F7F1E3]">
                      {BRAND_INFO.instagramHandle}
                    </div>
                  </div>
                </a>
              </div>

              <div className="mt-7 pt-6 border-t border-[#F7F1E3]/15">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Lakshmi Herbals! I would like to connect regarding your herbal products.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp ({BRAND_INFO.phoneDisplay})
                </a>
              </div>
            </div>
          </div>

          {/* Right: Functional Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm
              defaultEnquiryType={defaultEnquiryType}
              defaultProduct={defaultProduct}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
