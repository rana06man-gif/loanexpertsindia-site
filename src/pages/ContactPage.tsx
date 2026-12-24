import React, {useState} from 'react';
import {CheckCircle2, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {BUSINESS, FORM_LOAN_OPTIONS} from '../data/site';
import {Link} from '../lib/router';

interface FormState {
  name: string;
  phone: string;
  email: string;
  loanType: string;
  city: string;
  message: string;
  consent: boolean;
}

interface SubmissionReceipt {
  referenceId: string;
  receivedAt: string;
  forwarded: boolean;
  deliveryNote: string;
  name: string;
  loanType: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  email: '',
  loanType: FORM_LOAN_OPTIONS[0],
  city: 'Greater Noida',
  message: '',
  consent: false,
};

function isValidIndianPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  return /^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
}

function isValidEmail(raw: string): boolean {
  if (!raw.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const validateClient = (state: FormState): Record<string, string> => {
    const next: Record<string, string> = {};
    if (state.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!isValidIndianPhone(state.phone)) {
      next.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!isValidEmail(state.email)) {
      next.email = 'Please enter a valid email address or leave it blank.';
    }
    if (state.message.trim().length < 10) {
      next.message = 'Please share a brief note (at least 10 characters) about your requirement.';
    }
    if (!state.consent) {
      next.consent =
        'Please confirm that you have read the Privacy Policy and understand we are a consultancy, not a lender.';
    }
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');

    const clientErrors = validateClient(form);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data?.error ||
            'Your message could not be sent right now. Please call +91 97189 51505 or message us on WhatsApp.',
        );
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        receivedAt: data.receivedAt,
        forwarded: Boolean(data.forwarded),
        deliveryNote: data.deliveryNote,
        name: form.name.trim(),
        loanType: form.loanType,
      });
      setForm(INITIAL_FORM);
    } catch {
      setSubmitError(
        'Network error while submitting the form. Please try again or call +91 97189 51505.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappFollowUpHref = receipt
    ? `${BUSINESS.whatsappHref}?text=${encodeURIComponent(
        `Hello Loan Experts India, I submitted an inquiry with reference ID ${receipt.referenceId} regarding ${receipt.loanType}.`,
      )}`
    : BUSINESS.whatsappHref;

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-[#0F4C5C]">Contact</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight text-[#0F172A]">
          Send an inquiry
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#475569]">
          Share your loan category and preferred contact details. Our office in Greater Noida can help you understand what documents are typically requested before you apply to a lender.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7">
          {receipt ? (
            <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-8">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#0F4C5C] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
                    Inquiry received
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    Thank you, {receipt.name}. {receipt.deliveryNote}
                  </p>
                </div>
              </div>

              <dl className="mt-6 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-[#64748B]">Reference ID</dt>
                  <dd className="mt-1 font-mono font-medium text-[#0F172A] tabular-nums">
                    {receipt.referenceId}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748B]">Loan category</dt>
                  <dd className="mt-1 font-medium text-[#0F172A]">{receipt.loanType}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs text-[#64748B]">Recorded at</dt>
                  <dd className="mt-1 text-[#475569] tabular-nums">
                    {new Date(receipt.receivedAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappFollowUpHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F4C5C] hover:bg-[#0A3642] rounded-lg whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Share reference on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="px-4 py-2.5 text-sm font-medium text-[#0F172A] border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] rounded-lg whitespace-nowrap"
                >
                  Send another inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-6"
            >
              {submitError && (
                <div
                  role="alert"
                  className="p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
                >
                  {submitError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#0F172A]">
                    Full name <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({...prev, name: e.target.value}))}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className="mt-2 block w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F4C5C] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F4C5C]/25"
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-[#0F172A]">
                    Mobile number <span className="text-[#991B1B]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({...prev, phone: e.target.value}))}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className="mt-2 block w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] tabular-nums focus:border-[#0F4C5C] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F4C5C]/25"
                    placeholder="10-digit mobile number"
                  />
                  {errors.phone && (
                    <p id="error-phone" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#0F172A]">
                    Email address <span className="text-[#64748B] font-normal">(optional)</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({...prev, email: e.target.value}))}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="mt-2 block w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F4C5C] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F4C5C]/25"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-loan-type" className="block text-sm font-medium text-[#0F172A]">
                    Loan category <span className="text-[#991B1B]">*</span>
                  </label>
                  <select
                    id="contact-loan-type"
                    name="loanType"
                    value={form.loanType}
                    onChange={(e) => setForm((prev) => ({...prev, loanType: e.target.value}))}
                    className="mt-2 block w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0F4C5C] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F4C5C]/25"
                  >
                    {FORM_LOAN_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-city" className="block text-sm font-medium text-[#0F172A]">
                  City
                </label>
                <input
                  id="contact-city"
                  name="city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm((prev) => ({...prev, city: e.target.value}))}
                  className="mt-2 block w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0F4C5C] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F4C5C]/25"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#0F172A]">
                  How can we help? <span className="text-[#991B1B]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({...prev, message: e.target.value}))}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className="mt-2 block w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F4C5C] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F4C5C]/25"
                  placeholder="Briefly describe your requirement. Do not share OTPs, passwords, or PAN/Aadhaar numbers here."
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-[#991B1B]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-start gap-3 text-sm text-[#475569] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm((prev) => ({...prev, consent: e.target.checked}))}
                    className="mt-1 h-4 w-4 rounded border-[#CBD5E1] accent-[#0F4C5C] shrink-0"
                  />
                  <span className="leading-relaxed">
                    I have read the{' '}
                    <Link
                      href="/privacy-policy"
                      className="text-[#0F4C5C] underline underline-offset-4"
                    >
                      Privacy Policy
                    </Link>{' '}
                    and{' '}
                    <Link href="/terms" className="text-[#0F4C5C] underline underline-offset-4">
                      Terms
                    </Link>
                    , and I understand {BUSINESS.name} is a consultancy, not a bank or lender.
                  </span>
                </label>
                {errors.consent && <p className="mt-1.5 text-xs text-[#991B1B]">{errors.consent}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#0F4C5C] hover:bg-[#0A3642] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
              >
                {submitting ? 'Submitting inquiry...' : 'Submit inquiry'}
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-semibold text-[#0F172A]">Office details</h2>

            <div className="flex items-start gap-3 text-sm text-[#475569]">
              <MapPin
                className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="leading-relaxed">{BUSINESS.fullAddress}</p>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Phone
                className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <a
                href={BUSINESS.phoneHref}
                className="text-[#0F172A] font-medium hover:text-[#0F4C5C] underline-offset-4 hover:underline tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <MessageCircle
                className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0F172A] font-medium hover:text-[#0F4C5C] underline-offset-4 hover:underline"
              >
                WhatsApp: +91 97189 51505
              </a>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Mail
                className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <a
                href={BUSINESS.emailHref}
                className="text-[#0F172A] font-medium hover:text-[#0F4C5C] underline-offset-4 hover:underline break-all"
              >
                {BUSINESS.email}
              </a>
            </div>

            <p className="pt-4 border-t border-[#E2E8F0] text-xs text-[#64748B]">{BUSINESS.hours}</p>
          </div>

          <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl p-6 text-sm leading-relaxed text-[#475569]">
            <p className="font-semibold text-[#0F172A] mb-1.5">Safety reminder</p>
            <p>
              We do not charge any advance fee. Never share OTPs, net banking passwords, ATM/card PINs, or personal UPI transfers with anyone claiming to represent {BUSINESS.name}.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
