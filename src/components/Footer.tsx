import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BrandLogo, BotanicalSprigSvg, InstagramIcon } from './BotanicalDecor';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { BRAND_INFO, buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0F3522] text-[#F7F1E3] overflow-hidden">
      {/* Decorative botanical accent */}
      <BotanicalSprigSvg className="pointer-events-none absolute -top-6 -right-8 w-64 h-64 text-[#E8B94F]/10" />
      <BotanicalSprigSvg className="pointer-events-none absolute bottom-0 -left-10 w-56 h-56 text-[#9BBF82]/10 rotate-45" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#F7F1E3]/15">
          {/* Brand Introduction */}
          <div className="space-y-4">
            <Link to="/" className="inline-block group">
              <BrandLogo light />
            </Link>
            <p className="text-sm text-[#F7F1E3]/80 leading-relaxed pt-1">
              Lakshmi Herbals supplies natural herbal products and raw botanical ingredients for
              wholesale buyers, retailers, and individual customers with a commitment to quality
              and reliable service.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#39834B] hover:bg-[#E8B94F] hover:text-[#174D32] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Chat
              </a>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Lakshmi Herbals on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F1E3]/10 hover:bg-[#C66A45] text-[#F7F1E3] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#E8B94F] mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Products Catalogue', to: '/products' },
                { label: 'Wholesale Supply', to: '/wholesale' },
                { label: 'Retail Sales', to: '/retail' },
                { label: 'Photo Gallery', to: '/gallery' },
                { label: 'Herbal Journal (Blog)', to: '/blog' },
                { label: 'Contact & Enquiries', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#F7F1E3]/80 hover:text-[#E8B94F] transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#E8B94F] mb-4">
              Product Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.id}`}
                    className="text-[#F7F1E3]/80 hover:text-[#E8B94F] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9BBF82]" />
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#E8B94F] mb-4">
              Connect With Us
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="flex items-start gap-3 text-[#F7F1E3]/85 hover:text-[#E8B94F] transition-colors"
                >
                  <Phone className="w-4 h-4 mt-0.5 text-[#E8B94F] shrink-0" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#9BBF82]">Phone &amp; WhatsApp</div>
                    <div className="font-medium">{BRAND_INFO.phoneDisplay}</div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.emailHref}
                  className="flex items-start gap-3 text-[#F7F1E3]/85 hover:text-[#E8B94F] transition-colors"
                >
                  <Mail className="w-4 h-4 mt-0.5 text-[#E8B94F] shrink-0" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#9BBF82]">Email</div>
                    <div className="font-medium break-all">{BRAND_INFO.email}</div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[#F7F1E3]/85 hover:text-[#E8B94F] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 mt-0.5 text-[#E8B94F] shrink-0" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#9BBF82]">Instagram</div>
                    <div className="font-medium inline-flex items-center gap-1">
                      {BRAND_INFO.instagramHandle}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F1E3]/65">
          <p>&copy; {year} Lakshmi Herbals. All rights reserved.</p>
          <p>Enquiry-Based Wholesale &amp; Retail Herbal Catalogue</p>
        </div>
      </div>
    </footer>
  );
}
