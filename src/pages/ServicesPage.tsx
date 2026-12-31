import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  Check,
  FileText,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { BUSINESS, SERVICES } from '../data/siteContent';

interface ServicesPageProps {
  onEnquireService: (topic: string) => void;
}

const SERVICE_ICONS = [FileText, Building2, UserCheck, BookOpenCheck] as const;

export function ServicesPage({ onEnquireService }: ServicesPageProps) {
  return (
    <div>
      {/* Page header */}
      <section className="bg-navy-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-medium text-crimson-600">Services</p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-navy-900 tracking-tight">
              Clear, Practical Tax &amp; Bookkeeping Services
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              We focus strictly on the core services below so every client receives careful
              attention, understandable explanations, and responsive support.
            </p>
          </div>
        </div>
      </section>

      {/* Four core services */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 divide-y divide-slate-200">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx] ?? FileText;
            return (
              <article
                key={service.id}
                id={service.id}
                className="py-10 first:pt-2 last:pb-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-navy-50 text-navy-900 shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-crimson-600 tabular-nums">
                      Service {service.index}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-[26px] text-navy-900 tracking-tight">
                    {service.title}
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    <strong className="font-semibold text-navy-900">Best suited for:</strong>{' '}
                    {service.whoItsFor}
                  </p>
                </div>

                <div className="lg:col-span-7 bg-navy-50 rounded-lg border border-slate-200 p-6 sm:p-8 space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-navy-900 mb-4">
                      How we can help
                    </h3>
                    <ul className="space-y-3">
                      {service.included.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                          <Check
                            className="w-4 h-4 text-crimson-600 mt-1 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-sm text-slate-600">
                      Need more details about {service.title.toLowerCase()}?
                    </span>
                    <button
                      type="button"
                      onClick={() => onEnquireService(service.enquiryTopic)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
                    >
                      Contact Us for Information
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Confidentiality note */}
      <section className="bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
          <div className="rounded-lg border border-slate-200 bg-white p-6 flex items-start gap-4">
            <ShieldAlert className="w-5 h-5 text-crimson-600 mt-0.5 shrink-0" aria-hidden="true" />
            <div className="space-y-1 text-sm text-slate-700 leading-relaxed">
              <p className="font-semibold text-navy-900">
                Keeping Your Information Confidential
              </p>
              <p>
                Please do not send Social Security numbers, bank account details, or tax
                documents through the website enquiry form. Reach out by contacting{' '}
                <strong className="font-medium text-navy-900">{BUSINESS.name}</strong> first so
                we can arrange a secure way to receive any records needed for your return or
                bookkeeping.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
