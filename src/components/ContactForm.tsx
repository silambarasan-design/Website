import { useState, useEffect, type FormEvent } from 'react';
import { Send, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { buildWhatsAppUrl, BRAND_INFO } from '../utils/whatsapp';

interface ContactFormProps {
  defaultEnquiryType?: 'Wholesale' | 'Retail' | 'General';
  defaultProduct?: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  enquiryType: 'Wholesale' | 'Retail' | 'General';
  productInterested: string;
  quantity: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  productInterested?: string;
  message?: string;
}

export function ContactForm({
  defaultEnquiryType = 'Wholesale',
  defaultProduct = '',
}: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    enquiryType: defaultEnquiryType,
    productInterested: defaultProduct,
    quantity: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      enquiryType: defaultEnquiryType,
      productInterested: defaultProduct || prev.productInterested,
    }));
  }, [defaultEnquiryType, defaultProduct]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      newErrors.name = 'Please enter your name.';
    }
    const cleanDigits = form.phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.productInterested.trim()) {
      newErrors.productInterested = 'Please select or enter a product/category.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      newErrors.message = 'Please include a short message about your requirement.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData(form);
  };

  const composeEnquirySummary = (data: FormState) => {
    return [
      `Hello Lakshmi Herbals!`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Enquiry Type: ${data.enquiryType}`,
      `Product Interested In: ${data.productInterested}`,
      data.quantity ? `Required Quantity: ${data.quantity}` : null,
      `Message: ${data.message}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  if (submittedData) {
    const mailSubject = encodeURIComponent(
      `${submittedData.enquiryType} Enquiry - ${submittedData.productInterested}`
    );
    const mailBody = encodeURIComponent(composeEnquirySummary(submittedData));

    return (
      <div className="rounded-3xl bg-white p-8 sm:p-10 border border-[#39834B]/25 shadow-xl">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#39834B]/15 text-[#39834B] mb-5">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#174D32]">
          Enquiry Ready to Send!
        </h3>
        <p className="mt-2 text-sm text-[#174D32]/80 leading-relaxed">
          Thank you, <span className="font-semibold">{submittedData.name}</span>. Your enquiry
          details have been prepared below. Send them directly to our team via WhatsApp or Email for
          an immediate response.
        </p>

        <div className="mt-5 rounded-2xl bg-[#F7F1E3] p-4 text-xs sm:text-sm text-[#174D32] space-y-1 border border-[#174D32]/10">
          <p>
            <strong>Enquiry Type:</strong> {submittedData.enquiryType}
          </p>
          <p>
            <strong>Product:</strong> {submittedData.productInterested}
          </p>
          {submittedData.quantity && (
            <p>
              <strong>Quantity:</strong> {submittedData.quantity}
            </p>
          )}
          <p>
            <strong>Message:</strong> {submittedData.message}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl(composeEnquirySummary(submittedData))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send via WhatsApp
          </a>
          <a
            href={`mailto:${BRAND_INFO.email}?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#174D32] hover:bg-[#39834B] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors"
          >
            <Send className="w-4 h-4" />
            Send via Email
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setForm({
                name: '',
                phone: '',
                email: '',
                enquiryType: defaultEnquiryType,
                productInterested: '',
                quantity: '',
                message: '',
              });
            }}
            className="inline-flex items-center rounded-full border border-[#174D32]/25 px-5 py-3 text-sm font-semibold text-[#174D32] hover:bg-[#F7F1E3] transition-colors"
          >
            New Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-white p-7 sm:p-9 border border-[#174D32]/10 shadow-xl space-y-5"
    >
      <div>
        <h3 className="font-serif text-2xl font-bold text-[#174D32]">Send Us an Enquiry</h3>
        <p className="text-sm text-[#174D32]/75 mt-1">
          Fill in your details below for wholesale pricing, bulk availability, or retail queries.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Customer Name */}
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-semibold text-[#174D32] mb-1.5">
            Customer Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[#174D32]/20 bg-[#FBF8F0] px-4 py-2.5 text-sm text-[#174D32] placeholder:text-[#174D32]/40 focus:border-[#39834B] focus:outline-none focus:ring-2 focus:ring-[#39834B]/20"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-[#C66A45] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-[#174D32] mb-1.5">
            Phone Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="e.g. 9876543210"
            className="w-full rounded-xl border border-[#174D32]/20 bg-[#FBF8F0] px-4 py-2.5 text-sm text-[#174D32] placeholder:text-[#174D32]/40 focus:border-[#39834B] focus:outline-none focus:ring-2 focus:ring-[#39834B]/20"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#C66A45] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email */}
        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-semibold text-[#174D32] mb-1.5">
            Email Address *
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#174D32]/20 bg-[#FBF8F0] px-4 py-2.5 text-sm text-[#174D32] placeholder:text-[#174D32]/40 focus:border-[#39834B] focus:outline-none focus:ring-2 focus:ring-[#39834B]/20"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#C66A45] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
            </p>
          )}
        </div>

        {/* Enquiry Type */}
        <div>
          <label htmlFor="enquiry-type" className="block text-xs font-semibold text-[#174D32] mb-1.5">
            Enquiry Type *
          </label>
          <select
            id="enquiry-type"
            value={form.enquiryType}
            onChange={(e) =>
              setForm({
                ...form,
                enquiryType: e.target.value as 'Wholesale' | 'Retail' | 'General',
              })
            }
            className="w-full rounded-xl border border-[#174D32]/20 bg-[#FBF8F0] px-4 py-2.5 text-sm text-[#174D32] focus:border-[#39834B] focus:outline-none focus:ring-2 focus:ring-[#39834B]/20"
          >
            <option value="Wholesale">Wholesale</option>
            <option value="Retail">Retail</option>
            <option value="General">General</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Product Interested In */}
        <div>
          <label
            htmlFor="enquiry-product"
            className="block text-xs font-semibold text-[#174D32] mb-1.5"
          >
            Product Interested In *
          </label>
          <input
            id="enquiry-product"
            list="herbal-product-suggestions"
            value={form.productInterested}
            onChange={(e) => setForm({ ...form, productInterested: e.target.value })}
            placeholder="e.g. Neem Powder, Turmeric, Bulk Herbs"
            className="w-full rounded-xl border border-[#174D32]/20 bg-[#FBF8F0] px-4 py-2.5 text-sm text-[#174D32] placeholder:text-[#174D32]/40 focus:border-[#39834B] focus:outline-none focus:ring-2 focus:ring-[#39834B]/20"
          />
          <datalist id="herbal-product-suggestions">
            {PRODUCT_CATEGORIES.map((c) => (
              <option key={c.id} value={c.name} />
            ))}
          </datalist>
          {errors.productInterested && (
            <p className="mt-1 text-xs text-[#C66A45] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.productInterested}
            </p>
          )}
        </div>

        {/* Required Quantity */}
        <div>
          <label
            htmlFor="enquiry-quantity"
            className="block text-xs font-semibold text-[#174D32] mb-1.5"
          >
            Required Quantity
          </label>
          <input
            id="enquiry-quantity"
            type="text"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            placeholder="e.g. 25 kg / 10 retail packs"
            className="w-full rounded-xl border border-[#174D32]/20 bg-[#FBF8F0] px-4 py-2.5 text-sm text-[#174D32] placeholder:text-[#174D32]/40 focus:border-[#39834B] focus:outline-none focus:ring-2 focus:ring-[#39834B]/20"
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="enquiry-message" className="block text-xs font-semibold text-[#174D32] mb-1.5">
          Message *
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about the herbal products, form (whole, cut, or powder), or delivery location..."
          className="w-full rounded-xl border border-[#174D32]/20 bg-[#FBF8F0] px-4 py-2.5 text-sm text-[#174D32] placeholder:text-[#174D32]/40 focus:border-[#39834B] focus:outline-none focus:ring-2 focus:ring-[#39834B]/20"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#C66A45] flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#174D32] to-[#39834B] hover:brightness-110 px-7 py-3.5 text-sm font-semibold text-[#F7F1E3] shadow-lg transition-all cursor-pointer"
      >
        <Send className="w-4 h-4" />
        Submit Enquiry
      </button>
    </form>
  );
}
