import {useState} from 'react';
import {Check, Copy, ExternalLink} from 'lucide-react';
import {BUSINESS} from '../data/site';
import {Link} from '../lib/router';

export function CertificatePage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.udyamNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <p className="text-sm font-medium text-[#0F4C5C]">Registration details</p>
      <h1 className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight text-[#0F172A]">
        Udyam registration certificate
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#475569] max-w-2xl">
        Below are the enterprise registration details displayed for {BUSINESS.name}. Registration under Udyam identifies an MSME enterprise with the Ministry of Micro, Small and Medium Enterprises; it is not a banking or NBFC lending licence.
      </p>

      <div className="mt-10 bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 sm:px-8 py-6 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs text-[#64748B]">Udyam Registration Number</p>
            <p className="mt-1 font-mono text-xl sm:text-2xl font-medium text-[#0F172A] tabular-nums">
              {BUSINESS.udyamNumber}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] hover:bg-[#F1F5F9] rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#0F4C5C]" strokeWidth={2} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Copy number</span>
              </>
            )}
          </button>
        </div>

        <dl className="divide-y divide-[#E2E8F0] text-sm">
          <div className="px-6 sm:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
            <dt className="font-medium text-[#475569]">Enterprise name</dt>
            <dd className="sm:col-span-2 text-[#0F172A] font-medium">{BUSINESS.name}</dd>
          </div>

          <div className="px-6 sm:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
            <dt className="font-medium text-[#475569]">Business activity</dt>
            <dd className="sm:col-span-2 text-[#0F172A]">
              Loan consultancy and documentation assistance (not a bank or lender)
            </dd>
          </div>

          <div className="px-6 sm:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
            <dt className="font-medium text-[#475569]">Office address</dt>
            <dd className="sm:col-span-2 text-[#0F172A] leading-relaxed">
              {BUSINESS.addressLine1}
              <br />
              {BUSINESS.addressLine2}
              <br />
              {BUSINESS.addressLine3}
            </dd>
          </div>

          <div className="px-6 sm:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
            <dt className="font-medium text-[#475569]">Telephone</dt>
            <dd className="sm:col-span-2 tabular-nums">
              <a
                href={BUSINESS.phoneHref}
                className="text-[#0F4C5C] hover:underline underline-offset-4 font-medium"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </dd>
          </div>

          <div className="px-6 sm:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
            <dt className="font-medium text-[#475569]">Email</dt>
            <dd className="sm:col-span-2">
              <a
                href={BUSINESS.emailHref}
                className="text-[#0F4C5C] hover:underline underline-offset-4 font-medium break-all"
              >
                {BUSINESS.email}
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl p-6 text-sm leading-relaxed text-[#475569] space-y-3">
        <p className="font-semibold text-[#0F172A]">Independent verification</p>
        <p>
          Visitors can verify any Udyam registration number on the official Ministry of MSME portal. Please ensure the enterprise name and registered unit address on this site match your printed Udyam certificate character for character.
        </p>
        <div className="pt-1 flex flex-wrap items-center gap-6">
          <a
            href="https://udyamregistration.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#0F4C5C] font-medium hover:underline underline-offset-4"
          >
            <span>udyamregistration.gov.in</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <Link
            href="/contact"
            className="text-[#0F172A] font-medium hover:text-[#0F4C5C] underline underline-offset-4"
          >
            Questions about our registration
          </Link>
        </div>
      </div>
    </div>
  );
}
