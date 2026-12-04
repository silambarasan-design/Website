import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Phone } from 'lucide-react';
import { BrandLogo } from './BotanicalDecor';
import { BRAND_INFO } from '../utils/whatsapp';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/wholesale', label: 'Wholesale' },
  { to: '/retail', label: 'Retail' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact Us' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F1E3]/95 backdrop-blur-md shadow-md border-b border-[#174D32]/10'
          : 'bg-[#F7F1E3]/90 backdrop-blur-sm border-b border-[#174D32]/10'
      }`}
    >
      {/* Top micro-bar for quick trust & contact */}
      <div className="hidden md:block bg-[#174D32] text-[#F7F1E3] text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <p className="tracking-wide text-[#F7F1E3]/90">
            Wholesale &amp; Retail Herbal Products &bull; Natural Ingredients &bull; Quality You Can Trust
          </p>
          <div className="flex items-center gap-5">
            <a
              href={BRAND_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#E8B94F] hover:text-white transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5" />
              {BRAND_INFO.phoneDisplay}
            </a>
            <a
              href={BRAND_INFO.emailHref}
              className="text-[#F7F1E3]/85 hover:text-[#E8B94F] transition-colors"
            >
              {BRAND_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20">
          <Link to="/" className="group focus:outline-none" aria-label="Lakshmi Herbals Home">
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#174D32] text-[#F7F1E3] shadow-sm'
                      : 'text-[#174D32]/85 hover:text-[#174D32] hover:bg-[#39834B]/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact?type=Wholesale"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8B94F] to-[#d9a434] px-5 py-2.5 text-sm font-semibold text-[#174D32] shadow-md hover:shadow-lg hover:brightness-105 transition-all duration-200"
            >
              Get a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-[#174D32] bg-[#174D32]/5 hover:bg-[#174D32]/10 transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#F7F1E3] border-t border-[#174D32]/10 shadow-xl">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#174D32] text-[#F7F1E3]'
                      : 'text-[#174D32] hover:bg-[#39834B]/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-[#174D32]/10 flex flex-col gap-2">
              <Link
                to="/contact?type=Wholesale"
                className="flex items-center justify-center gap-2 rounded-full bg-[#E8B94F] px-5 py-3 text-sm font-semibold text-[#174D32] shadow"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={BRAND_INFO.phoneHref}
                className="flex items-center justify-center gap-2 rounded-full border border-[#174D32]/20 px-5 py-2.5 text-sm font-medium text-[#174D32]"
              >
                <Phone className="w-4 h-4" />
                Call {BRAND_INFO.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
