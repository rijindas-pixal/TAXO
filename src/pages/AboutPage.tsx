import { useState } from 'react';
import { ArrowRight, Briefcase, Mail, Phone } from 'lucide-react';
import {
  ABOUT_COMMITMENTS,
  BUSINESS,
  SERVICES_WORKSPACE_IMAGE,
  type PageId,
} from '../data/siteContent';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onBookConsultation: () => void;
}

export function AboutPage({ onNavigate, onBookConsultation }: AboutPageProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div>
      {/* Page header */}
      <section className="bg-navy-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-medium text-crimson-600">About Us</p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-navy-900 tracking-tight">
              Honest, Attentive Tax &amp; Bookkeeping Support in Houston
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {BUSINESS.name} is a newly established tax preparation and bookkeeping practice
              based in Houston, Texas, led by {BUSINESS.leader}.
            </p>
          </div>
        </div>
      </section>

      {/* Firm story & purpose */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5">
              {imageFailed ? (
                <div className="h-[300px] lg:h-full lg:min-h-[380px] rounded-lg border border-slate-200 bg-navy-50 flex flex-col items-center justify-center p-8 text-center gap-3">
                  <Briefcase className="w-10 h-10 text-navy-900" aria-hidden="true" />
                  <p className="font-display font-bold text-lg text-navy-900">
                    Led by {BUSINESS.leader}
                  </p>
                  <p className="text-sm text-slate-600">{BUSINESS.cityState}</p>
                </div>
              ) : (
                <div className="h-[300px] sm:h-[360px] lg:h-full lg:min-h-[380px] rounded-lg overflow-hidden border border-slate-200 bg-navy-50">
                  <img
                    src={SERVICES_WORKSPACE_IMAGE}
                    alt="Organized tax review folder and calculator on desk at Prime Tax & Book Keeping Solutions"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                Our Purpose
              </h2>
              <p className="text-base text-slate-700 leading-relaxed max-w-2xl">
                We started {BUSINESS.name} with a simple goal: to give individuals, self-employed
                workers, and small business owners in Houston a dependable place to get help with
                their tax filings and bookkeeping—without feeling rushed, overlooked, or buried in
                complicated terminology.
              </p>
              <p className="text-base text-slate-700 leading-relaxed max-w-2xl">
                Under the leadership of {BUSINESS.leader}, our practice is built around direct
                accountability and careful work. As a new firm, we earn trust the right way: by
                listening carefully, answering questions honestly, double-checking every detail,
                and keeping our clients informed at each step.
              </p>

              <div className="pt-4 mt-2 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
                <div>
                  <p className="text-xs font-medium text-slate-500">Leadership</p>
                  <p className="mt-1 font-display font-semibold text-base text-navy-900">
                    {BUSINESS.leader}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Office Location</p>
                  <p className="mt-1 font-display font-semibold text-base text-navy-900">
                    {BUSINESS.cityState}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guiding principles */}
      <section className="bg-navy-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="max-w-2xl space-y-2.5 mb-12">
            <p className="text-sm font-medium text-crimson-600">How We Work</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
              What You Can Expect From Our Office
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ABOUT_COMMITMENTS.map((item, idx) => (
              <div
                key={item.title}
                className="bg-white rounded-lg border border-slate-200 p-6 sm:p-7 space-y-2.5"
              >
                <p className="text-xs font-medium text-crimson-600 tabular-nums">0{idx + 1}</p>
                <h3 className="font-display font-bold text-lg text-navy-900">{item.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next step CTA */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
          <div className="rounded-lg border border-slate-200 bg-navy-900 text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display font-bold text-2xl tracking-tight">
                Have Questions Before Getting Started?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Speak directly with our office to learn how we can help with your personal return,
                self-employed taxes, or small business bookkeeping.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-crimson-600 rounded-md hover:bg-crimson-700 transition-colors whitespace-nowrap cursor-pointer"
              >
                Book a Consultation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/25 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore Services
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 hover:text-navy-900 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-crimson-600" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.emailHref}
              className="inline-flex items-center gap-2 hover:text-navy-900 transition-colors"
            >
              <Mail className="w-4 h-4 text-crimson-600" aria-hidden="true" />
              {BUSINESS.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
