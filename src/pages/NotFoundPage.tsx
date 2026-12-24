import {BUSINESS} from '../data/site';
import {Link} from '../lib/router';

export function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-24 text-center">
      <p className="font-mono text-xs text-[#64748B] tabular-nums">404</p>
      <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
        Page not found
      </h1>
      <p className="mt-4 text-base text-[#475569] max-w-md mx-auto">
        The page you requested does not exist on {BUSINESS.name}. Use one of the links below to return to the site.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F4C5C] hover:bg-[#0A3642] rounded-lg"
        >
          Back to home
        </Link>
        <Link
          href="/certificate"
          className="px-5 py-2.5 text-sm font-medium text-[#0F172A] border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] rounded-lg"
        >
          View certificate
        </Link>
        <Link
          href="/contact"
          className="px-5 py-2.5 text-sm font-medium text-[#0F4C5C] underline underline-offset-4"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
