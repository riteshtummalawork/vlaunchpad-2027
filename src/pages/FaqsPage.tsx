import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQS_CONFIG } from '@/data/faqs';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';

export default function FaqsPage() {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQS_CONFIG.items[0]?.id ?? null);

  usePageMeta({
    title: 'Frequently Asked Questions',
    description:
      'Find answers on eligibility, tracks, registration status, and summit logistics for V-LaunchPad 2027.',
    path: '/faqs',
  });

  const filtered = FAQS_CONFIG.items.filter((item) => {
    const matchCat = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return (
    <>
      <PageHeader
        eyebrow="Participant Knowledge Base"
        title="Frequently Asked"
        italicWord="Questions"
        subtitle="Everything teams need to know about participating in V-LaunchPad 2027 at VIT-AP University."
        breadcrumbLabel="FAQs"
      />

      <section className="surface-ivory py-16 md:py-24">
        <div className="container-editorial max-w-4xl space-y-8">
          {/* Search + Category Controls */}
          <div className="space-y-4">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[var(--text-dark-muted)] absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g. tracks, fee, prototype, venue)..."
                className="w-full min-h-[48px] pl-11 pr-4 rounded-xl border border-[var(--border-light-strong)] bg-white text-[var(--text-dark)] placeholder:text-[var(--text-dark-muted)]"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter FAQs by category">
              {FAQS_CONFIG.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`touch-target px-4 py-2 rounded-full text-xs font-mono-tech transition-colors ${
                    category === cat
                      ? 'bg-[#0C0E13] text-white'
                      : 'bg-white border border-[var(--border-light)] text-[var(--text-dark)] hover:border-[var(--text-dark)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Accessible Accordion */}
          <div className="space-y-3">
            {filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[var(--border-light)] bg-white overflow-hidden"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="touch-target w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-display font-bold text-lg text-[var(--text-dark)]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[var(--brand-accent)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="px-6 pb-6 text-[var(--text-dark-muted)] leading-relaxed border-t border-[var(--border-light)] pt-4"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
            {filtered.length === 0 && (
              <p className="text-center py-8 text-[var(--text-dark-muted)]">
                No matching questions found. Try clearing your search filter.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
