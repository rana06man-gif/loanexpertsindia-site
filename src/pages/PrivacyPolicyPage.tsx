import {BUSINESS} from '../data/site';
import {Link} from '../lib/router';

export function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <p className="text-sm font-medium text-[#0F4C5C]">Legal</p>
      <h1 className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight text-[#0F172A]">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-[#64748B]">Last updated: 24 December 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-7 text-[#334155]">
        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            1. Who we are
          </h2>
          <p>
            This Privacy Policy explains how {BUSINESS.name} (Udyam Registration:{' '}
            <span className="font-mono text-xs">{BUSINESS.udyamNumber}</span>), located at{' '}
            {BUSINESS.fullAddress}, handles personal information submitted through this website or during loan consultancy communications. {BUSINESS.name} is a loan consultancy, not a bank, NBFC, or lender.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            2. Information we collect
          </h2>
          <p>
            When you use our contact form, email us, call us, or message us on WhatsApp, we may collect:
          </p>
          <ul className="mt-3 space-y-2 list-disc pl-5 text-[#475569]">
            <li>Your full name, mobile number, and email address (if provided).</li>
            <li>The loan category and city you select in your inquiry.</li>
            <li>Any brief message or requirement summary you choose to share.</li>
            <li>Basic technical metadata such as submission timestamp and a generated reference ID.</li>
          </ul>
          <p className="mt-3">
            Please do not submit bank passwords, OTPs, card PINs, or unmasked identity document numbers through the website contact form.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            3. How we use your information
          </h2>
          <ul className="space-y-2 list-disc pl-5 text-[#475569]">
            <li>To respond to your consultation inquiry and explain relevant documentation checklists.</li>
            <li>To maintain an internal record of inquiries using a reference ID so our office can follow up accurately.</li>
            <li>To comply with applicable Indian legal, regulatory, or accounting obligations.</li>
          </ul>
          <p className="mt-3">
            We do not sell your personal information to third parties, data brokers, or telemarketing networks.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            4. Sharing with lenders
          </h2>
          <p>
            If you later choose to proceed with a formal loan application, any submission of financial or KYC documents to a bank or NBFC occurs only with your knowledge and explicit consent. Once shared with a lender, your data is governed by that lender&apos;s own privacy policy.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            5. Data storage and retention
          </h2>
          <p>
            Inquiry submissions are kept only for as long as reasonably required to respond to your request and maintain basic business records. You may request correction or deletion of your inquiry details at any time using the contact information below.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            6. External links
          </h2>
          <p>
            This website includes links to external services such as WhatsApp (wa.me) and the Government of India Udyam portal (udyamregistration.gov.in). We are not responsible for the privacy practices of external websites.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0F172A] mb-3">
            7. Contact and data requests
          </h2>
          <p>
            For questions about this Privacy Policy, or to request access, correction, or deletion of your personal data, contact us at:
          </p>
          <div className="mt-4 bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-5 space-y-1.5 text-sm text-[#475569]">
            <p className="font-semibold text-[#0F172A]">{BUSINESS.name}</p>
            <p>{BUSINESS.fullAddress}</p>
            <p className="tabular-nums">
              Phone:{' '}
              <a href={BUSINESS.phoneHref} className="text-[#0F4C5C] underline underline-offset-4">
                {BUSINESS.phoneDisplay}
              </a>
            </p>
            <p>
              Email:{' '}
              <a href={BUSINESS.emailHref} className="text-[#0F4C5C] underline underline-offset-4">
                {BUSINESS.email}
              </a>
            </p>
          </div>
        </section>

        <div className="pt-6 border-t border-[#E2E8F0] flex flex-wrap gap-6 text-sm">
          <Link href="/terms" className="text-[#0F4C5C] font-medium underline underline-offset-4">
            Read Terms &amp; Conditions
          </Link>
          <Link href="/contact" className="text-[#0F172A] font-medium hover:text-[#0F4C5C] underline underline-offset-4">
            Contact our office
          </Link>
        </div>
      </div>
    </div>
  );
}
