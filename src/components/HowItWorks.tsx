import { Search, MessageSquareText, Handshake, Truck } from 'lucide-react';
import { SectionHeading } from './BotanicalDecor';

const STEPS = [
  {
    step: '01',
    icon: Search,
    title: 'Product Selection',
    description:
      'Browse our herbal product categories and identify your requirements.',
    accent: 'from-[#39834B] to-[#174D32]',
  },
  {
    step: '02',
    icon: MessageSquareText,
    title: 'Enquiry & Requirements',
    description:
      'Contact our team with product details and required quantities.',
    accent: 'from-[#E8B94F] to-[#d9a434]',
  },
  {
    step: '03',
    icon: Handshake,
    title: 'Pricing & Confirmation',
    description:
      'Discuss wholesale or retail pricing and order requirements.',
    accent: 'from-[#C66A45] to-[#b05735]',
  },
  {
    step: '04',
    icon: Truck,
    title: 'Order Processing',
    description:
      'Coordinate order confirmation, packaging and delivery arrangements.',
    accent: 'from-[#174D32] to-[#0F3522]',
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-[#FBF8F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Simple & Transparent Process"
          title="How Our Business Works"
          subtitle="From browsing botanicals to receiving your packed order, our enquiry-first workflow keeps every wholesale and retail purchase straightforward."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-3xl bg-white p-7 border border-[#174D32]/10 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-md`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-serif text-3xl font-bold text-[#174D32]/15">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#174D32]">{item.title}</h3>
                <p className="mt-2.5 text-sm text-[#174D32]/78 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
