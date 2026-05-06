import { Routes, Route, Navigate } from 'react-router-dom';
import PageLayout from './components/PageLayout';
import Home from './pages/Home';
import Product from './pages/Product';
import Solutions from './pages/Solutions';
import GlobalPlatform from './pages/GlobalPlatform';
import WhyCavient from './pages/WhyCavient';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import Careers from './pages/Careers';
import Pricing from './pages/Pricing';
import Security from './pages/Security';
import Integrations from './pages/Integrations';
import BlogListing from './pages/BlogListing';
import BlogPost from './pages/BlogPost';
import HelpCenter from './pages/HelpCenter';
import BookDemo from './pages/BookDemo';
import Login from './pages/Login';
import LegalPage from './pages/LegalPage';
import Company from './pages/Company';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/*" element={
        <PageLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/global" element={<GlobalPlatform />} />
            <Route path="/why-cavient" element={<WhyCavient />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/security" element={<Security />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/blog" element={<BlogListing />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/help" element={<HelpCenter />} />
            <Route path="/book-demo" element={<BookDemo />} />
            <Route path="/privacy" element={<LegalPage title="Privacy Policy" />} />
            <Route path="/terms" element={<LegalPage title="Terms of Use" />} />
            <Route path="/company" element={<Company />} />
            <Route path="/resources" element={<Navigate to="/blog" replace />} />
          </Routes>
        </PageLayout>
      } />
    </Routes>
  );
}
