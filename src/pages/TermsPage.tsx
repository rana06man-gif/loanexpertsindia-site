import {BUSINESS} from '../data/site';
import {Link} from '../lib/router';

export function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <p className="text-sm font-medium text-[#0F4C5C]">Legal</p>
      <h1 className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight text-[#0F172A]">
        Terms &amp; Conditions
      </h1>
      <p className="mt-3 text-sm text-[#64748B]">Last updated: 24 December 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-7 text-[#334155]">
        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            1. Nature of service
          </h2>
          <p>
            {BUSINESS.name} (Udyam Registration:{' '}
            <span className="font-mono text-xs">{BUSINESS.udyamNumber}</span>) operates solely as a loan consultancy providing general information about loan categories and document preparation assistance. We are not a bank, Non-Banking Financial Company (NBFC), housing finance company, or direct lender.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            2. No guarantee of approval or terms
          </h2>
          <p>
            We do not guarantee loan approval, processing timelines, interest rates, fees, tenure, loan-to-value ratios, or sanctioned amounts. Every credit assessment, property valuation, verification check, and final borrowing decision is made independently by the lender to whom you apply.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            3. No advance fee policy
          </h2>
          <p>
            {BUSINESS.name} does not charge any advance fee prior to consultation or application review. Any person asking you for upfront cash, personal UPI transfers, OTPs, or banking credentials in our name is not authorized to do so. Please report such requests immediately to{' '}
            <a href={BUSINESS.phoneHref} className="text-[#0F4C5C] underline underline-offset-4 tabular-nums">
              {BUSINESS.phoneDisplay}
            </a>{' '}
            or{' '}
            <a href={BUSINESS.emailHref} className="text-[#0F4C5C] underline underline-offset-4">
              {BUSINESS.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            4. Accuracy of applicant documents
          </h2>
          <p>
            You are solely responsible for ensuring that all KYC, income, banking, business, and property documents you provide to any lender are genuine, complete, and accurate. We do not alter, create, or misrepresent financial or identity records.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            5. Website content
          </h2>
          <p>
            The checklists and explanations published on this website are provided for general informational purposes only and do not constitute legal, tax, or investment advice. Requirements vary by lender and borrower profile and may change without notice.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            6. Lender agreements govern
          </h2>
          <p>
            Any loan you obtain is governed strictly by the sanction letter, key fact statement, and executed loan agreement between you and the lender. You should read those documents carefully and understand all applicable charges before signing.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            7. Governing law and jurisdiction
          </h2>
          <p>
            These terms are governed by the laws of India. Any dispute arising out of the use of this website shall be subject to the jurisdiction of the competent courts in Gautam Buddha Nagar (Greater Noida), Uttar Pradesh.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            8. Contact
          </h2>
          <p>
            {BUSINESS.name}, {BUSINESS.fullAddress}. Phone:{' '}
            <a href={BUSINESS.phoneHref} className="text-[#0F4C5C] underline underline-offset-4 tabular-nums">
              {BUSINESS.phoneDisplay}
            </a>
            . Email:{' '}
            <a href={BUSINESS.emailHref} className="text-[#0F4C5C] underline underline-offset-4">
              {BUSINESS.email}
            </a>
            .
          </p>
        </section>

        <div className="pt-6 border-t border-[#E2E8F0] flex flex-wrap gap-6 text-sm">
          <Link href="/privacy-policy" className="text-[#0F4C5C] font-medium underline underline-offset-4">
            Read Privacy Policy
          </Link>
          <Link href="/certificate" className="text-[#0F172A] font-medium hover:text-[#0F4C5C] underline underline-offset-4">
            View Udyam certificate details
          </Link>
        </div>
      </div>
    </div>
  );
}
