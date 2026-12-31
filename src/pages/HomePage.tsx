import { useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  Briefcase,
  Building2,
  FileText,
  Mail,
  Phone,
  UserCheck,
} from 'lucide-react';
import {
  BUSINESS,
  HERO_OFFICE_IMAGE,
  SERVICES,
  WHY_CHOOSE_ITEMS,
  type PageId,
} from '../data/siteContent';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onEnquireService: (topic: string) => void;
}

const SERVICE_ICONS = [FileText, Building2, UserCheck, BookOpenCheck] as const;

export function HomePage({ onNavigate, onEnquireService }: HomePageProps) {
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  return (
    <div>
      {/* Hero section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-medium text-crimson-600 tracking-wide">
                Houston, Texas &middot; Tax Preparation &amp; Bookkeeping
              </p>

              <h1 className="font-display font-bold text-navy-900 tracking-tight leading-[1.12] text-[clamp(2.15rem,4vw,3.35rem)]">
                Your Smart Choice for Tax &amp; Bookkeeping Solutions
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {BUSINESS.name} helps individuals, self-employed professionals, and small
                businesses in Houston stay organized, file accurately, and manage everyday
                bookkeeping with clear, personal support.
              </p>

              {/* Two simple contact options as requested */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BUSINESS.emailHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-navy-900 bg-white border border-navy-900/25 rounded-md hover:bg-navy-50 hover:border-navy-900 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
                >
                  <Mail className="w-4 h-4 shrink-0 text-crimson-600" aria-hidden="true" />
                  <span>Email Us</span>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 tabular-nums">
                <span>{BUSINESS.phoneDisplay}</span>
                <span aria-hidden="true" className="text-slate-300">
                  &middot;
                </span>
                <span>{BUSINESS.email}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              {heroImageFailed ? (
                <div className="h-[300px] sm:h-[380px] lg:h-full lg:min-h-[420px] w-full rounded-lg border border-slate-200 bg-navy-50 flex flex-col items-center justify-center p-8 text-center gap-3">
                  <Briefcase className="w-10 h-10 text-navy-900" aria-hidden="true" />
                  <p className="font-display font-bold text-lg text-navy-900">{BUSINESS.name}</p>
                  <p className="text-sm text-slate-600 max-w-xs">{BUSINESS.fullAddress}</p>
                </div>
              ) : (
                <div className="h-[300px] sm:h-[380px] lg:h-full lg:min-h-[420px] w-full rounded-lg overflow-hidden border border-slate-200 bg-navy-50">
                  <img
                    src={HERO_OFFICE_IMAGE}
                    alt="Sunlit consultation room at Prime Tax & Book Keeping Solutions in Houston, Texas"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main services overview */}
      <section className="bg-navy-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-medium text-crimson-600">Our Services</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                Focused Tax &amp; Bookkeeping Assistance
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Straightforward support built around the four core services our Houston office
                provides today.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-crimson-600 transition-colors self-start md:self-auto whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-900"
            >
              View Full Service Details
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] ?? FileText;
              return (
                <article
                  key={service.id}
                  className="bg-white rounded-lg border border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors hover:border-navy-900/35"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-navy-50 text-navy-900">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium text-slate-400 tabular-nums">
                        {service.index}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-navy-900">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onEnquireService(service.enquiryTopic)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-600 hover:text-crimson-700 transition-colors cursor-pointer"
                    >
                      Ask About This Service
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="max-w-2xl space-y-2.5 mb-12">
            <p className="text-sm font-medium text-crimson-600">Why Choose Us</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
              A Straightforward Approach You Can Rely On
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              As a newly established Houston firm led by {BUSINESS.leader}, our focus is doing
              the fundamentals carefully and treating every client with respect.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div key={item.title} className="pt-5 border-t-2 border-navy-900/15 space-y-2.5">
                <p className="text-xs font-medium text-crimson-600 tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="font-display font-bold text-lg text-navy-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct consultation invitation */}
      <section className="bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                Ready to Discuss Your Tax or Bookkeeping Needs?
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Reach out to schedule a consultation at our office at {BUSINESS.addressLine1},
                Houston, or ask a quick question by phone or email.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onEnquireService('Book a Consultation')}
                className="px-6 py-3 text-sm sm:text-base font-semibold text-white bg-crimson-600 rounded-md hover:bg-crimson-700 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book a Consultation
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="px-6 py-3 text-sm sm:text-base font-semibold text-white border border-white/25 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                About Our Firm
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
