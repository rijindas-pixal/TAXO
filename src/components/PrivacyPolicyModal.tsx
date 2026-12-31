import { useEffect, useRef } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { BUSINESS } from '../data/siteContent';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col bg-white rounded-lg border border-slate-200 shadow-xl overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-navy-900 shrink-0" aria-hidden="true" />
            <h2
              id="privacy-policy-title"
              className="text-lg font-display font-bold text-navy-900"
            >
              Privacy Policy
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close Privacy Policy"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-slate-500 hover:text-navy-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6 overflow-y-auto space-y-5 text-sm text-slate-700 leading-relaxed">
          <p className="text-xs text-slate-500">
            Last updated: December 2026 &middot; {BUSINESS.name}
          </p>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-navy-900">1. General Information</h3>
            <p>
              {BUSINESS.name} respects your privacy. This website is designed to introduce our
              tax preparation and bookkeeping services in Houston, Texas, and to make it simple
              for prospective clients to request a consultation or ask general questions.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-navy-900">
              2. Do Not Submit Sensitive Tax Information Online
            </h3>
            <p>
              Please <strong>do not</strong> enter Social Security numbers (SSNs), Individual
              Taxpayer Identification Numbers (ITINs), Employer Identification Numbers (EINs),
              bank account numbers, credit card numbers, passwords, or copies of tax returns in
              the general contact form on this website. The contact form is intended strictly for
              basic contact details and brief enquiries. Once you connect with our office, we
              will guide you on a safe method for sharing confidential records.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-navy-900">3. Contact Enquiries</h3>
            <p>
              Details entered into the enquiry form are prepared directly in your browser so you
              can send your message to{' '}
              <a
                href={BUSINESS.emailHref}
                className="text-navy-900 underline underline-offset-2 hover:text-crimson-600"
              >
                {BUSINESS.email}
              </a>{' '}
              using your preferred email app. This website does not require account registration
              and does not store your form submission on a public database.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-navy-900">4. Map Integration</h3>
            <p>
              Our Contact Us page embeds Google Maps to display our office location at{' '}
              {BUSINESS.fullAddress}. Use of the embedded map is subject to Google&apos;s{' '}
              <a
                href="https://maps.google.com/help/terms_maps/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy-900 underline underline-offset-2 hover:text-crimson-600"
              >
                Maps Additional Terms of Service
              </a>{' '}
              and{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy-900 underline underline-offset-2 hover:text-crimson-600"
              >
                Privacy Policy
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-navy-900">5. Questions</h3>
            <p>
              If you have any questions about this Privacy Policy, please contact {BUSINESS.name}{' '}
              at{' '}
              <a
                href={BUSINESS.phoneHref}
                className="text-navy-900 underline underline-offset-2 hover:text-crimson-600 tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>{' '}
              or{' '}
              <a
                href={BUSINESS.emailHref}
                className="text-navy-900 underline underline-offset-2 hover:text-crimson-600"
              >
                {BUSINESS.email}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
