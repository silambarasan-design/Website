import { Leaf, Layers, HeartHandshake, PackagePlus, MessageSquareCheck, Sparkles } from 'lucide-react';
import { SectionHeading } from './BotanicalDecor';

const REASONS = [
  {
    icon: Leaf,
    title: 'Quality-Focused Selection',
    description:
      'Every herbal product and raw botanical material is chosen with care for visual cleanliness, natural aroma, and consistency.',
    color: 'bg-[#39834B]/15 text-[#39834B] border-[#39834B]/25',
  },
  {
    icon: Layers,
    title: 'Wholesale & Retail Availability',
    description:
      'Flexible supply catering seamlessly to individual household buyers as well as commercial retailers and distributors.',
    color: 'bg-[#E8B94F]/25 text-[#174D32] border-[#E8B94F]/40',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Oriented Service',
    description:
      'Helpful, transparent guidance on product forms, availability, and order coordination tailored to your needs.',
    color: 'bg-[#C66A45]/15 text-[#C66A45] border-[#C66A45]/25',
  },
  {
    icon: PackagePlus,
    title: 'Bulk Order Enquiries',
    description:
      'Dedicated handling for bulk quantities, repeat wholesale requirements, and raw material sourcing.',
    color: 'bg-[#174D32]/12 text-[#174D32] border-[#174D32]/20',
  },
  {
    icon: MessageSquareCheck,
    title: 'Reliable Communication',
    description:
      'Direct reachability via phone, WhatsApp, email, and Instagram for quick clarifications and order updates.',
    color: 'bg-[#9BBF82]/30 text-[#174D32] border-[#9BBF82]/50',
  },
  {
    icon: Sparkles,
    title: 'Wide Herbal Selection',
    description:
      'From neem, amla, turmeric, and tulsi to assorted raw materials and finely milled herbal powders.',
    color: 'bg-[#E8B94F]/20 text-[#C66A45] border-[#E8B94F]/35',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-[#F7F1E3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Choose Lakshmi Herbals?"
          subtitle="Built on honest sourcing, responsive communication, and a genuine appreciation for traditional Indian botanicals."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="rounded-3xl bg-white/90 backdrop-blur-sm p-7 border border-[#174D32]/10 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div
                  className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl border ${reason.color} mb-5`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#174D32]">{reason.title}</h3>
                <p className="mt-2.5 text-sm text-[#174D32]/78 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
