import {useEffect} from 'react';
import {Layout} from './components/Layout';
import {RouterProvider, useRouter} from './lib/router';
import {AboutPage} from './pages/AboutPage';
import {CertificatePage} from './pages/CertificatePage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {NotFoundPage} from './pages/NotFoundPage';
import {PrivacyPolicyPage} from './pages/PrivacyPolicyPage';
import {ServicesPage} from './pages/ServicesPage';
import {TermsPage} from './pages/TermsPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Loan Experts India',
  '/services': 'Services — Loan Experts India',
  '/about': 'About — Loan Experts India',
  '/certificate': 'Udyam Registration Certificate — Loan Experts India',
  '/contact': 'Contact — Loan Experts India',
  '/privacy-policy': 'Privacy Policy — Loan Experts India',
  '/terms': 'Terms & Conditions — Loan Experts India',
};

function RouteSwitch() {
  const {pathname} = useRouter();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] ?? 'Page Not Found — Loan Experts India';
  }, [pathname]);

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/services':
      return <ServicesPage />;
    case '/about':
      return <AboutPage />;
    case '/certificate':
      return <CertificatePage />;
    case '/contact':
      return <ContactPage />;
    case '/privacy-policy':
      return <PrivacyPolicyPage />;
    case '/terms':
      return <TermsPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <Layout>
        <RouteSwitch />
      </Layout>
    </RouterProvider>
  );
}
