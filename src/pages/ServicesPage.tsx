import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {LOAN_CATEGORIES, type LoanCategory} from '../data/site';
import {Link} from '../lib/router';

type GroupFilter = 'all' | LoanCategory['group'];

const FILTER_OPTIONS: {value: GroupFilter; label: string}[] = [
  {value: 'all', label: 'All categories'},
  {value: 'individual', label: 'Individual'},
  {value: 'business', label: 'Business & MSME'},
  {value: 'secured', label: 'Secured'},
];

export function ServicesPage() {
  const [filter, setFilter] = useState<GroupFilter>('all');

  const visibleCategories =
    filter === 'all' ? LOAN_CATEGORIES : LOAN_CATEGORIES.filter((item) => item.group === filter);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-[#0F4C5C]">Services</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight text-[#0F172A]">
          Document preparation and loan option guidance
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#475569]">
          Loan Experts India assists applicants in understanding borrowing structures and preparing complete documentation before submitting an application to a lender. We do not publish third-party bank or NBFC names without an active written agreement, and we do not quote or promise lender rates or approval outcomes.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div
          role="group"
          aria-label="Filter loan categories"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setFilter(option.value)}
                aria-pressed={active}
                className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C] ${
                  active
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#64748B] tabular-nums">
          Showing {visibleCategories.length} of {LOAN_CATEGORIES.length} categories
        </p>
      </div>

      <div className="divide-y divide-[#E2E8F0]">
        {visibleCategories.map((category) => (
          <article key={category.id} id={category.id} className="py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-[#64748B] tabular-nums">{category.index}.</p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                  {category.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{category.summary}</p>
                <p className="mt-5 text-xs leading-relaxed text-[#475569] bg-[#F1F5F9] rounded-lg p-4">
                  <span className="font-semibold text-[#0F172A]">Lender decision: </span>
                  {category.lenderNote}
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#0F172A] mb-3">
                    How we help
                  </h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#475569]">
                    {category.howWeHelp.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-[#0F4C5C] shrink-0">
                          &ndash;
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#0F172A] mb-3">
                    Typical documents requested
                  </h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#475569]">
                    {category.typicalDocuments.map((doc) => (
                      <li key={doc} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-[#0F4C5C] shrink-0">
                          &ndash;
                        </span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-8 bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
            Need help organizing your documents?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Share which category you are considering and we can outline the usual paperwork involved. Final terms remain with the lender you choose.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F4C5C] hover:bg-[#0A3642] rounded-lg whitespace-nowrap shrink-0"
        >
          <span>Contact our office</span>
          <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
