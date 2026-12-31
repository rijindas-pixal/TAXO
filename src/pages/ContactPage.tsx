import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  CalendarCheck,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { BUSINESS, ENQUIRY_TOPICS } from '../data/siteContent';
import { OfficeMap } from '../components/OfficeMap';

interface ContactPageProps {
  initialTopic: string;
  focusFormSignal: number;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactPage({ initialTopic, focusFormSignal }: ContactPageProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const formSectionRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    topic: initialTopic || 'Book a Consultation',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setForm((prev) => ({ ...prev, topic: initialTopic }));
    }
  }, [initialTopic]);

  useEffect(() => {
    if (focusFormSignal > 0) {
      formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 300);
      return () => window.clearTimeout(timer);
    }
  }, [focusFormSignal]);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) {
      next.name = 'Please enter your full name.';
    }
    const phoneDigits = data.phone.replace(/\D/g, '');
    if (!data.phone.trim()) {
      next.phone = 'Please enter your phone number.';
    } else if (phoneDigits.length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.message.trim()) {
      next.message = 'Please include a short message about how we can help.';
    } else if (data.message.trim().length < 10) {
      next.message = 'Please share a brief note (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData({
      ...form,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    setCopied(false);
  };

  const buildMailtoHref = (data: FormState) => {
    const subject = `${data.topic} — ${data.name}`;
    const body = [
      `Hello ${BUSINESS.name},`,
      '',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Service / Topic: ${data.topic}`,
      '',
      'Message:',
      data.message,
    ].join('\n');

    return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    const summaryText = [
      `To: ${BUSINESS.email}`,
      `Subject: ${submittedData.topic} — ${submittedData.name}`,
      `Name: ${submittedData.name}`,
      `Phone: ${submittedData.phone}`,
      `Email: ${submittedData.email}`,
      `Message: ${submittedData.message}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setErrors({});
    setCopied(false);
    setForm({
      name: '',
      phone: '',
      email: '',
      topic: 'Book a Consultation',
      message: '',
    });
  };

  const handleAppointmentClick = () => {
    setSubmittedData(null);
    setForm((prev) => ({ ...prev, topic: 'Book a Consultation' }));
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 250);
  };

  return (
    <div>
      {/* Page header */}
      <section className="bg-navy-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-crimson-600">Contact Us</p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-navy-900 tracking-tight">
                Get in Touch With Our Houston Office
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Call, email, or send a short enquiry below. We are glad to answer general
                questions and help arrange an appointment.
              </p>
            </div>

            <button
              type="button"
              onClick={handleAppointmentClick}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-crimson-600 rounded-md hover:bg-crimson-700 transition-colors self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson-600"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              Request an Appointment
            </button>
          </div>
        </div>
      </section>

      {/* Main contact grid */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left column: Address, Phone, Email & Map */}
            <div className="lg:col-span-5 space-y-8">
              <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-7 space-y-6">
                <div>
                  <h2 className="font-display font-bold text-xl text-navy-900">
                    {BUSINESS.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">Led by {BUSINESS.leader}</p>
                </div>

                <ul className="space-y-4 text-sm sm:text-base text-slate-700">
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="w-5 h-5 text-crimson-600 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500 mb-0.5">Office Address</p>
                      <p className="text-navy-900 font-medium leading-snug">
                        {BUSINESS.addressLine1}
                        <br />
                        {BUSINESS.addressLine2}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone
                      className="w-5 h-5 text-crimson-600 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500 mb-0.5">Phone</p>
                      <a
                        href={BUSINESS.phoneHref}
                        className="text-navy-900 font-medium hover:text-crimson-600 transition-colors tabular-nums"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail
                      className="w-5 h-5 text-crimson-600 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500 mb-0.5">Email</p>
                      <a
                        href={BUSINESS.emailHref}
                        className="text-navy-900 font-medium hover:text-crimson-600 transition-colors break-all"
                      >
                        {BUSINESS.email}
                      </a>
                    </div>
                  </li>
                </ul>

                <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Call Now
                  </a>
                  <a
                    href={BUSINESS.emailHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-navy-900 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-crimson-600" aria-hidden="true" />
                    Email Us
                  </a>
                </div>
              </div>

              {/* Google Maps location */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display font-bold text-lg text-navy-900">
                    Office Location
                  </h2>
                  <a
                    href={BUSINESS.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-crimson-600 transition-colors whitespace-nowrap"
                  >
                    Directions
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <OfficeMap />
              </div>
            </div>

            {/* Right column: Enquiry & Appointment Form */}
            <div ref={formSectionRef} className="lg:col-span-7 scroll-mt-24">
              <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:p-9 space-y-6">
                <div className="space-y-2">
                  <h2 className="font-display font-bold text-2xl text-navy-900 tracking-tight">
                    Send an Enquiry or Request an Appointment
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Share your contact details and a short note below. There is no account or
                    registration required.
                  </p>
                </div>

                {/* Mandatory confidentiality notice */}
                <div
                  role="note"
                  className="rounded-md border border-crimson-600/25 bg-crimson-50 p-4 flex items-start gap-3"
                >
                  <ShieldAlert
                    className="w-5 h-5 text-crimson-600 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-slate-800 leading-relaxed">
                    <p className="font-semibold text-crimson-700">
                      Important Privacy Notice
                    </p>
                    <p className="mt-0.5">
                      Please <strong>do not</strong> submit sensitive documents, tax returns,
                      bank account numbers, or Social Security numbers (SSNs) through this
                      general contact form.
                    </p>
                  </div>
                </div>

                {submittedData ? (
                  <div className="rounded-lg border border-navy-900/15 bg-navy-50 p-6 sm:p-7 space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-navy-900 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <h3 className="font-display font-bold text-lg text-navy-900">
                          Your Enquiry Is Ready to Send
                        </h3>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          Click below to open this message directly in your email app addressed
                          to <strong>{BUSINESS.email}</strong>, or copy it to send from any
                          email service. You are also welcome to call us at{' '}
                          <a
                            href={BUSINESS.phoneHref}
                            className="font-semibold text-navy-900 underline underline-offset-2 tabular-nums"
                          >
                            {BUSINESS.phoneDisplay}
                          </a>
                          .
                        </p>
                      </div>
                    </div>

                    <div className="bg-white rounded-md border border-slate-200 p-4 text-sm text-slate-700 space-y-1.5">
                      <p>
                        <span className="font-semibold text-navy-900">Name:</span>{' '}
                        {submittedData.name}
                      </p>
                      <p>
                        <span className="font-semibold text-navy-900">Phone:</span>{' '}
                        <span className="tabular-nums">{submittedData.phone}</span>
                      </p>
                      <p>
                        <span className="font-semibold text-navy-900">Email:</span>{' '}
                        {submittedData.email}
                      </p>
                      <p>
                        <span className="font-semibold text-navy-900">Topic:</span>{' '}
                        {submittedData.topic}
                      </p>
                      <p className="pt-1 border-t border-slate-100 whitespace-pre-wrap">
                        {submittedData.message}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                      <a
                        href={buildMailtoHref(submittedData)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-crimson-600 rounded-md hover:bg-crimson-700 transition-colors whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Open in Email App
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-navy-900 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 shrink-0 text-navy-900" aria-hidden="true" />
                            Copied Message
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                            Copy Message
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors cursor-pointer"
                      >
                        Edit or Start New Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-navy-900 mb-1.5"
                        >
                          Full Name <span className="text-crimson-600">*</span>
                        </label>
                        <input
                          ref={nameInputRef}
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          placeholder="Your name"
                          className={`w-full px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-white rounded-md border focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-colors ${
                            errors.name ? 'border-crimson-600' : 'border-slate-300'
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1 text-xs font-medium text-crimson-700"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-navy-900 mb-1.5"
                        >
                          Phone Number <span className="text-crimson-600">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, phone: e.target.value }));
                            if (errors.phone) {
                              setErrors((prev) => ({ ...prev, phone: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                          placeholder="(281) 555-0199"
                          className={`w-full px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-white rounded-md border focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-colors tabular-nums ${
                            errors.phone ? 'border-crimson-600' : 'border-slate-300'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="contact-phone-error"
                            role="alert"
                            className="mt-1 text-xs font-medium text-crimson-700"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-navy-900 mb-1.5"
                        >
                          Email Address <span className="text-crimson-600">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          placeholder="you@example.com"
                          className={`w-full px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-white rounded-md border focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-colors ${
                            errors.email ? 'border-crimson-600' : 'border-slate-300'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1 text-xs font-medium text-crimson-700"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="block text-sm font-semibold text-navy-900 mb-1.5"
                        >
                          How Can We Help?
                        </label>
                        <select
                          id="contact-topic"
                          value={form.topic}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, topic: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-white rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-colors"
                        >
                          {ENQUIRY_TOPICS.map((topic) => (
                            <option key={topic} value={topic}>
                              {topic}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Short Message <span className="text-crimson-600">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) {
                            setErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        placeholder="Briefly tell us what service you are looking for or your preferred time for a call. Please omit SSNs or sensitive document details."
                        className={`w-full px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-white rounded-md border focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-colors resize-y ${
                          errors.message ? 'border-crimson-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-crimson-700"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="px-7 py-3 text-sm sm:text-base font-semibold text-white bg-crimson-600 rounded-md hover:bg-crimson-700 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson-600"
                      >
                        Prepare Enquiry
                      </button>
                      <p className="text-xs text-slate-500">
                        Opens ready to send to {BUSINESS.email}
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
