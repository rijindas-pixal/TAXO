import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS, NAV_ITEMS, type PageId } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenPrivacy: () => void;
}

export function Footer({ onNavigate, onOpenPrivacy }: FooterProps) {
  return (
    <footer className="bg-navy-900 text-slate-200 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Business identity & summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <BrandLogo variant="dark" />
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Practical, straightforward tax preparation and bookkeeping services for individuals,
              self-employed professionals, and small businesses in Houston, Texas.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white tracking-wide mb-4">Navigation</h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-slate-300 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-white tracking-wide mb-4">
              Contact Information
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-crimson-400 mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {BUSINESS.addressLine1}
                  <br />
                  {BUSINESS.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-crimson-400 shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-crimson-400 shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-300">
          <p>
            &copy; {BUSINESS.copyrightYear} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>Do not send Social Security numbers or tax documents via the web form.</span>
            <span aria-hidden="true" className="hidden sm:inline text-slate-500">
              &middot;
            </span>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
