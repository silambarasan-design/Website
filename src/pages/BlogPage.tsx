import { useState } from 'react';
import { BookOpen, Clock, X, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { BLOG_POSTS, type BlogPost } from '../data/gallery';
import { Link } from 'react-router-dom';

export function BlogPage() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <>
      <SeoHead
        title="Herbal Journal & Guides | Lakshmi Herbals"
        description="Read botanical guides, bulk sourcing checklists, and herbal storage tips from Lakshmi Herbals."
      />

      <PageHero
        eyebrow="Herbal Journal"
        title="Botanical Notes, Sourcing & Care Guides"
        description="Helpful articles on selecting raw herbal materials, understanding traditional Indian botanicals, and caring for herbal powders."
        breadcrumb="Blog"
      />

      <section className="py-16 bg-[#F7F1E3] min-h-[55vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col rounded-3xl bg-white border border-[#174D32]/10 shadow-md hover:shadow-xl overflow-hidden transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between text-xs text-[#39834B] font-semibold mb-3">
                    <span className="rounded-full bg-[#39834B]/10 px-3 py-1">{post.category}</span>
                    <span className="inline-flex items-center gap-1 text-[#174D32]/65">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-serif text-xl font-bold text-[#174D32] leading-snug">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#174D32]/78 leading-relaxed flex-1">
                    {post.excerpt}
                  </p>

                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#174D32] hover:text-[#39834B] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    Read Article
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* CTA Strip */}
          <div className="mt-14 rounded-3xl bg-[#FBF8F0] p-8 border border-[#174D32]/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#174D32]">
                Have Questions About Any Herbal Material?
              </h3>
              <p className="text-sm text-[#174D32]/75 mt-1">
                Our team is happy to share product availability and discuss your requirements.
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 rounded-full bg-[#174D32] hover:bg-[#39834B] px-7 py-3 text-sm font-semibold text-white transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
        >
          <div
            className="relative max-w-2xl w-full max-h-[88vh] overflow-y-auto rounded-3xl bg-[#FBF8F0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="sticky top-4 float-right mr-4 mt-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#174D32] text-white hover:bg-[#0F3522]"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activePost.image}
              alt={activePost.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-7 sm:p-9 space-y-4">
              <div className="flex items-center gap-3 text-xs font-semibold text-[#39834B]">
                <span className="rounded-full bg-[#39834B]/10 px-3 py-1">
                  {activePost.category}
                </span>
                <span>{activePost.readTime}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#174D32]">
                {activePost.title}
              </h2>
              <div className="space-y-4 pt-2 text-sm sm:text-base text-[#174D32]/85 leading-relaxed">
                {activePost.content.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
