import {ArrowRight, MessageCircle, Phone} from 'lucide-react';
import {EditorialImage} from '../components/EditorialImage';
import {BUSINESS, LOAN_CATEGORIES, MEDIA, PROCESS_STEPS} from '../data/site';
import {Link} from '../lib/router';

export function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#0F4C5C] mb-4">
                {BUSINESS.name} &middot; Gaur City Mall, Greater Noida
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-[#0F172A]">
                {BUSINESS.heroHeading}
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-[#475569] max-w-xl">
                {BUSINESS.heroSubtext}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F4C5C] hover:bg-[#0A3642] rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
                >
                  <span>Discuss your requirement</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </Link>

                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 text-[#0F4C5C]" strokeWidth={1.75} aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#475569]">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#0F4C5C] underline-offset-4 hover:underline tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  &middot;
                </span>
                <Link
                  href="/certificate"
                  className="hover:text-[#0F4C5C] underline-offset-4 hover:underline font-mono text-xs tabular-nums"
                >
                  {BUSINESS.udyamNumber}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E8F1F3]">
                <EditorialImage
                  src={MEDIA.heroDesk}
                  alt="Consultation meeting table with organized document folders at a modern office in Greater Noida"
                  className="w-full h-full object-cover"
                  fallbackLabel="Loan Experts India Consultancy Office"
                />
              </div>
            </div>
          </div>

          {/* Full-width factual principle row */}
          <div className="mt-14 pt-10 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">Our role</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                Independent loan consultancy for option guidance and document readiness.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">Advance fees</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                We do not charge any advance fee for consultation or application review.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">Final decision</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                Approval, interest rate, tenure, and sanctioned amount are decided by the lender.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">Office location</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                Gaur City Mall, Sector 4, Greater Noida West, Uttar Pradesh 201304.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Categories Overview */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#E2E8F0]">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A]">
              Loan categories we help you navigate
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              We explain documentation checklists, typical lender criteria, and key contract terms across six common borrowing categories.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] hover:text-[#0A3642] whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            <span>View full checklists</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {LOAN_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#64748B] tabular-nums shrink-0">
                  {category.index}.
                </span>
                <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                  {category.title}
                </h3>
              </div>
              <p className="md:col-span-6 text-sm leading-relaxed text-[#475569]">
                {category.summary}
              </p>
              <div className="md:col-span-2 md:text-right">
                <Link
                  href="/services"
                  className="text-sm font-medium text-[#0F4C5C] hover:text-[#0A3642] underline underline-offset-4 whitespace-nowrap"
                >
                  Documents
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-[#FFFFFF] border-y border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E8F1F3]">
                <EditorialImage
                  src={MEDIA.documentPrep}
                  alt="Neatly arranged document folders, notebook, and calculator prepared for a loan consultation"
                  className="w-full h-full object-cover"
                  fallbackLabel="Document Preparation Checklist"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A]">
                How our consultation process works
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569] max-w-xl">
                Every file follows a straightforward sequence so you know what to prepare before applying directly to a lender.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.number} className="pt-4 border-t border-[#E2E8F0]">
                    <p className="font-mono text-xs text-[#0F4C5C] tabular-nums">
                      {step.number}.
                    </p>
                    <h3 className="mt-2 font-sans text-base font-semibold text-[#0F172A]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Disclosure & Contact CTA */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-8 sm:p-10">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
              Speak with our office before you apply
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569] max-w-xl">
              If you would like to review what documents apply to your loan requirement, contact our office in Greater Noida. We never ask for OTPs, passwords, or advance payments.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F4C5C] hover:bg-[#0A3642] rounded-lg whitespace-nowrap shrink-0"
              >
                <span>Open contact form</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link
                href="/certificate"
                className="text-sm font-medium text-[#0F4C5C] hover:text-[#0A3642] underline underline-offset-4 whitespace-nowrap"
              >
                View Udyam registration details
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-[#E2E8F0] space-y-3 text-sm text-[#475569]">
            <p className="font-semibold text-[#0F172A]">{BUSINESS.name}</p>
            <p className="leading-relaxed">{BUSINESS.fullAddress}</p>
            <p className="pt-1 tabular-nums">
              Phone:{' '}
              <a
                href={BUSINESS.phoneHref}
                className="text-[#0F4C5C] hover:underline underline-offset-4 font-medium"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </p>
            <p>
              WhatsApp:{' '}
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0F4C5C] hover:underline underline-offset-4 font-medium"
              >
                Message on WhatsApp
              </a>
            </p>
            <p className="text-xs text-[#64748B] pt-1">{BUSINESS.hours}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
