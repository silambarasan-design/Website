import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(
        'Hello Lakshmi Herbals! I visited your website and would like to enquire about your herbal products.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Lakshmi Herbals on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white px-4 py-3.5 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5"
    >
      <MessageCircle className="w-6 h-6 fill-current" />
      <span className="hidden sm:inline text-sm font-semibold pr-1">WhatsApp Enquiry</span>
    </a>
  );
}
