import {ArrowRight} from 'lucide-react';
import {EditorialImage} from '../components/EditorialImage';
import {BUSINESS, MEDIA} from '../data/site';
import {Link} from '../lib/router';

export function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-[#0F4C5C]">About</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight text-[#0F172A]">
          Clear consultancy without misleading promises
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#475569]">
          {BUSINESS.name} is an independent loan consultancy operating from Greater Noida, Uttar Pradesh. We work with individuals and business owners who want plain-language help understanding loan structures and preparing clean application files.
        </p>
      </div>

      <div className="mt-12 aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E8F1F3]">
        <EditorialImage
          src={MEDIA.officeLounge}
          alt="Quiet modern consultation lounge and office interior"
          className="w-full h-full object-cover"
          fallbackLabel="Greater Noida Consultation Office"
        />
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 pb-16 border-b border-[#E2E8F0]">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#0F172A]">What we do</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="text-[#0F4C5C] shrink-0">
                &ndash;
              </span>
              <span>
                Explain common loan categories, documentation checklists, and typical eligibility factors such as income records, credit history, and property papers.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="text-[#0F4C5C] shrink-0">
                &ndash;
              </span>
              <span>
                Help you prepare accurate, well-structured files before you submit an application directly to a regulated lender.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="text-[#0F4C5C] shrink-0">
                &ndash;
              </span>
              <span>
                Help you read key sections of a sanction letter or loan agreement such as tenure, reset clauses, processing fees, and foreclosure rules.
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-[#0F172A]">What we do not do</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="text-[#0F4C5C] shrink-0">
                &ndash;
              </span>
              <span>
                We are not a bank, NBFC, digital lending app, or licensed financial institution. We do not disburse funds.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="text-[#0F4C5C] shrink-0">
                &ndash;
              </span>
              <span>
                We do not guarantee loan approval, specific interest rates, processing timelines, or sanctioned amounts. Every lending decision belongs to the lender.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="text-[#0F4C5C] shrink-0">
                &ndash;
              </span>
              <span>
                We do not charge any advance fee, and we never ask clients for OTPs, banking passwords, or card PINs.
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
            Lender representations
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] max-w-2xl">
            We do not claim direct tie-ups with unnamed or unverified banks and NBFCs, and we do not display bank logos unless a current written agreement explicitly permits it. Borrowers remain free to compare and apply directly with any lender of their choice.
          </p>
        </div>

        <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 space-y-3">
          <p className="text-sm font-semibold text-[#0F172A]">Registration &amp; office</p>
          <p className="text-xs font-mono text-[#0F4C5C] tabular-nums">{BUSINESS.udyamNumber}</p>
          <p className="text-sm leading-relaxed text-[#475569]">{BUSINESS.fullAddress}</p>
          <div className="pt-2 flex flex-wrap gap-4 text-sm">
            <Link
              href="/certificate"
              className="text-[#0F4C5C] hover:underline underline-offset-4 font-medium"
            >
              Certificate details
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-[#0F172A] hover:text-[#0F4C5C] font-medium"
            >
              <span>Contact us</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
