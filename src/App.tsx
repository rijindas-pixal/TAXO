import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import type { PageId } from './data/siteContent';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'about' || hash === 'services' || hash === 'contact') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());
  const [enquiryTopic, setEnquiryTopic] = useState<string>('Book a Consultation');
  const [focusFormSignal, setFocusFormSignal] = useState<number>(0);
  const [privacyOpen, setPrivacyOpen] = useState<boolean>(false);
  const [quotaExceeded, setQuotaExceeded] = useState<boolean>(false);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const navigateTo = useCallback((page: PageId, scrollToTop = true) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleEnquireService = useCallback(
    (topic: string) => {
      setEnquiryTopic(topic);
      setCurrentPage('contact');
      if (window.location.hash !== '#contact') {
        window.history.pushState(null, '', '#contact');
      }
      setFocusFormSignal((prev) => prev + 1);
    },
    []
  );

  const handleBookConsultation = useCallback(() => {
    handleEnquireService('Book a Consultation');
  }, [handleEnquireService]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        currentPage={currentPage}
        onNavigate={(page) => navigateTo(page, true)}
        onBookConsultation={handleBookConsultation}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={(page) => navigateTo(page, true)}
            onEnquireService={handleEnquireService}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            onNavigate={(page) => navigateTo(page, true)}
            onBookConsultation={handleBookConsultation}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage onEnquireService={handleEnquireService} />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            initialTopic={enquiryTopic}
            focusFormSignal={focusFormSignal}
          />
        )}
      </main>

      <Footer
        onNavigate={(page) => navigateTo(page, true)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <PrivacyPolicyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
