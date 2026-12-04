import { Link } from 'react-router-dom';
import { MessageCircle, FileText } from 'lucide-react';
import type { HerbalProduct } from '../data/products';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';

export function ProductCard({ product }: { product: HerbalProduct }) {
  return (
    <article className="group flex flex-col rounded-3xl bg-white border border-[#174D32]/10 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F1E3]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#174D32]/90 text-[#F7F1E3] px-3 py-1 text-[11px] font-medium backdrop-blur-sm">
            {product.categoryName}
          </span>
        </div>
        <span className="absolute bottom-3 right-3 rounded-full bg-[#F7F1E3]/95 text-[#174D32] px-3 py-1 text-[11px] font-semibold shadow">
          {product.form}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-1.5 mb-2">
          {product.availableFor.map((mode) => (
            <span
              key={mode}
              className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                mode === 'Wholesale'
                  ? 'bg-[#E8B94F]/25 text-[#174D32]'
                  : 'bg-[#9BBF82]/25 text-[#174D32]'
              }`}
            >
              {mode}
            </span>
          ))}
        </div>

        <h3 className="font-serif text-xl font-bold text-[#174D32] leading-snug">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-[#174D32]/78 leading-relaxed flex-1">
          {product.description}
        </p>

        <div className="mt-5 pt-4 border-t border-[#174D32]/10 flex flex-wrap items-center gap-2.5">
          <a
            href={buildProductWhatsAppUrl(product.name, product.availableFor.join(' / '))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Enquiry
          </a>
          <Link
            to={`/contact?product=${encodeURIComponent(product.name)}&type=${
              product.availableFor.includes('Wholesale') ? 'Wholesale' : 'Retail'
            }`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#174D32]/20 hover:border-[#174D32] hover:bg-[#174D32] hover:text-[#F7F1E3] px-4 py-2.5 text-xs font-semibold text-[#174D32] transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            Quote
          </Link>
        </div>
      </div>
    </article>
  );
}
