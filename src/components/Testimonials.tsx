import { Quote, Info } from 'lucide-react';
import { TESTIMONIALS_PLACEHOLDER } from '../data/gallery';
import { SectionHeading } from './BotanicalDecor';

export function Testimonials() {
  return (
    <section className="py-20 bg-[#FBF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer Feedback"
          title="Client & Partner Perspectives"
          subtitle="Template testimonial cards clearly marked for replacement with verified buyer feedback."
        />

        <div className="mt-6 max-w-2xl mx-auto flex items-center justify-center gap-2 rounded-2xl bg-[#E8B94F]/20 border border-[#E8B94F]/45 px-4 py-2.5 text-xs text-[#174D32]">
          <Info className="w-4 h-4 shrink-0 text-[#C66A45]" />
          <span>
            Note: Sample placeholder cards below — replace with genuine customer reviews before
            final launch.
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS_PLACEHOLDER.map((item) => (
            <blockquote
              key={item.id}
              className="rounded-3xl bg-white p-7 border border-dashed border-[#39834B]/35 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Quote className="w-8 h-8 text-[#E8B94F]" />
                  <span className="rounded-full bg-[#9BBF82]/25 px-3 py-0.5 text-[11px] font-semibold text-[#174D32]">
                    Placeholder Content
                  </span>
                </div>
                <p className="text-sm text-[#174D32]/85 leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 pt-4 border-t border-[#174D32]/10">
                <div className="font-serif font-bold text-[#174D32]">{item.author}</div>
                <div className="text-xs text-[#39834B] mt-0.5">{item.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
