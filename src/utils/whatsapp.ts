export const BRAND_INFO = {
  name: 'Lakshmi Herbals',
  tagline: "Nature's Goodness. Naturally Yours.",
  subtitle: 'Wholesale & Retail Herbal Products | Natural Ingredients | Quality You Can Trust',
  phoneDisplay: '8778544981',
  phoneHref: 'tel:+918778544981',
  whatsappNumber: '918778544981',
  email: 'lakshmiherbals72@gmail.com',
  emailHref: 'mailto:lakshmiherbals72@gmail.com',
  instagramHandle: '@lakshmiherbals72',
  instagramUrl: 'https://www.instagram.com/lakshmiherbals72/',
};

/**
 * Generates a WhatsApp click-to-chat URL with prefilled enquiry text.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    "Hello Lakshmi Herbals! I would like to enquire about your herbal products and availability.";
  const text = encodeURIComponent(customMessage ?? defaultMessage);
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${text}`;
}

export function buildProductWhatsAppUrl(productName: string, enquiryType = 'Retail / Wholesale'): string {
  const message = `Hello Lakshmi Herbals! I am interested in "${productName}" (${enquiryType} enquiry). Please share availability and further details.`;
  return buildWhatsAppUrl(message);
}
