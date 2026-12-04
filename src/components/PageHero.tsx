import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { BotanicalLeafSvg } from './BotanicalDecor';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export function PageHero({ eyebrow, title, description, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative bg-[#174D32] text-[#F7F1E3] py-16 sm:py-20 overflow-hidden botanical-pattern-dark">
      <BotanicalLeafSvg className="pointer-events-none absolute top-8 right-[10%] w-20 h-20 text-[#E8B94F]/25 animate-float-slow" />
      <BotanicalLeafSvg className="pointer-events-none absolute bottom-4 left-[6%] w-16 h-16 text-[#9BBF82]/20 animate-float-reverse rotate-45" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs text-[#E8B94F]/90 mb-5" aria-label="Breadcrumb">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#F7F1E3] font-medium">{breadcrumb}</span>
        </nav>

        <span className="inline-block rounded-full bg-[#E8B94F]/20 border border-[#E8B94F]/40 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#E8B94F] mb-4">
          {eyebrow}
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#F7F1E3]/85 leading-relaxed max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
