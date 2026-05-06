import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, Globe, Shield, CreditCard, Users, Briefcase, HelpCircle, BookOpen } from 'lucide-react';

const products = [
  { name: 'Core Platform', desc: 'Centralized care management', path: '/product', icon: Shield },
  { name: 'EHR & Clinical', desc: 'Electronic health records', path: '/product#ehr', icon: BookOpen },
  { name: 'Billing & RCM', desc: 'Financial operations', path: '/product#billing', icon: CreditCard },
  { name: 'Workforce', desc: 'Staffing & scheduling', path: '/product#workforce', icon: Users },
];

const solutions = [
  { name: 'Home Health', desc: 'Agencies and providers', path: '/solutions#home-health', icon: Globe },
  { name: 'Hospice Care', desc: 'End-of-life management', path: '/solutions#hospice', icon: Shield },
  { name: 'Skilled Nursing', desc: 'Facility management', path: '/solutions#nursing', icon: Briefcase },
  { name: 'Assisted Living', desc: 'Residential care', path: '/solutions#living', icon: Users },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="section-container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <img src="https://www.cavient.com/logo.png" alt="Cavient" className="h-14 lg:h-20 w-auto" referrerPolicy="no-referrer" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="relative" onMouseEnter={() => setActiveDropdown('product')} onMouseLeave={() => setActiveDropdown(null)}>
            <button className="flex items-center gap-1 text-sm font-semibold text-text-primary hover:text-gray-600 transition-colors">
              Product <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'product' ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {activeDropdown === 'product' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full -left-4 w-60 bg-white border border-border shadow-premium rounded-2xl p-4 mt-2"
                >
                  <div className="grid gap-2">
                    <Link to="/product" className="p-2 rounded-lg hover:bg-light-bg text-sm font-medium text-text-primary">Overview</Link>
                    <Link to="/product#ehr" className="p-2 rounded-lg hover:bg-light-bg text-sm font-medium text-text-primary">EHR</Link>
                    <Link to="/product#billing" className="p-2 rounded-lg hover:bg-light-bg text-sm font-medium text-text-primary">Billing</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative" onMouseEnter={() => setActiveDropdown('solutions')} onMouseLeave={() => setActiveDropdown(null)}>
            <button className="flex items-center gap-1 text-sm font-semibold text-text-primary hover:text-gray-600 transition-colors">
              Solutions <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'solutions' ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {activeDropdown === 'solutions' && (
                <motion.div 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: 10 }}
                   className="absolute top-full -left-4 w-64 bg-white border border-border shadow-premium rounded-2xl p-4 mt-2"
                >
                  <div className="grid gap-2">
                    <Link to="/solutions" className="p-2 rounded-lg hover:bg-light-bg text-sm font-medium text-text-primary">Home Healthcare</Link>
                    <Link to="/solutions" className="p-2 rounded-lg hover:bg-light-bg text-sm font-medium text-text-primary">Hospice Care</Link>
                    <Link to="/solutions" className="p-2 rounded-lg hover:bg-light-bg text-sm font-medium text-text-primary">Skilled Nursing</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/global" className="text-sm font-semibold text-text-primary hover:text-gray-600 transition-colors">Global Platform</Link>
          <Link to="/why-cavient" className="text-sm font-semibold text-text-primary hover:text-gray-600 transition-colors">Why Cavient</Link>
          
          <div className="relative" onMouseEnter={() => setActiveDropdown('resources')} onMouseLeave={() => setActiveDropdown(null)}>
            <button className="flex items-center gap-1 text-sm font-semibold text-text-primary hover:text-gray-600 transition-colors">
              Resources <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'resources' ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {activeDropdown === 'resources' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full -left-4 w-48 bg-white border border-border shadow-premium rounded-2xl p-4 mt-2"
                >
                  <div className="grid gap-2">
                    <Link to="/blog" className="p-2 rounded-lg hover:bg-light-bg text-sm font-medium text-text-primary">Blog</Link>
                    <Link to="/help" className="p-2 rounded-lg hover:bg-light-bg text-sm font-medium text-text-primary">Help Center</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative" onMouseEnter={() => setActiveDropdown('company')} onMouseLeave={() => setActiveDropdown(null)}>
            <button className="flex items-center gap-1 text-sm font-semibold text-text-primary hover:text-gray-600 transition-colors">
              Company <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'company' ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {activeDropdown === 'company' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full -left-4 w-48 bg-white border border-border shadow-premium rounded-2xl p-4 mt-2"
                >
                  <div className="grid gap-2">
                    <Link to="/about" className="p-2 rounded-lg hover:bg-light-bg text-sm font-medium text-text-primary">About Us</Link>
                    <Link to="/careers" className="p-2 rounded-lg hover:bg-light-bg text-sm font-medium text-text-primary">Careers</Link>
                    <Link to="/contact" className="p-2 rounded-lg hover:bg-light-bg text-sm font-medium text-text-primary">Contact</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          <Link to="/login" className="text-sm font-semibold text-text-primary hover:text-primary-blue transition-colors">Login</Link>
          <Link to="/book-demo" className="px-6 py-2.5 bg-primary-blue text-white text-sm font-bold rounded-lg hover:bg-blue-600 transition-all">Book a Demo</Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2 text-dark-navy" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>


      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-border overflow-hidden"
          >
            <div className="section-container py-8 grid gap-6">
              <div className="grid gap-3">
                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Platform</p>
                <Link to="/product" className="text-lg font-bold text-text-primary">Product</Link>
                <Link to="/solutions" className="text-lg font-bold text-text-primary">Solutions</Link>
                <Link to="/global" className="text-lg font-bold text-text-primary">Global Platform</Link>
                <Link to="/why-cavient" className="text-lg font-bold text-text-primary">Why Cavient</Link>
              </div>
              <div className="grid gap-3">
                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Resources</p>
                <Link to="/blog" className="text-lg font-bold text-text-primary">Resources & Blog</Link>
                <Link to="/pricing" className="text-lg font-bold text-text-primary">Pricing</Link>
                <Link to="/help" className="text-lg font-bold text-text-primary">Help Center</Link>
              </div>
              <div className="pt-6 border-t border-border flex flex-col gap-4">
                <Link to="/login" className="btn-secondary text-center">Login</Link>
                <Link to="/book-demo" className="btn-primary text-center">Book Demo</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
