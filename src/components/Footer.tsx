import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#04101F] text-white pt-20 pb-10">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <img src="https://www.cavient.com/logo.png" alt="Cavient" className="h-16 w-auto brightness-0 invert" referrerPolicy="no-referrer" />
            </Link>
            <p className="text-gray-400 max-w-xs mb-8 leading-relaxed text-sm font-medium">
              The global platform for home healthcare management. Built with compliance at the core and care at heart.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Linkedin size={16} className="text-gray-400" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Twitter size={16} className="text-gray-400" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Mail size={16} className="text-gray-400" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm">Product</h4>
            <ul className="space-y-4 text-xs font-semibold">
              <li><Link to="/product" className="text-gray-400 hover:text-white transition-colors">Overview</Link></li>
              <li><Link to="/product#ehr" className="text-gray-400 hover:text-white transition-colors">EHR</Link></li>
              <li><Link to="/security" className="text-gray-400 hover:text-white transition-colors">Compliance</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-white transition-colors">Billing</Link></li>
              <li><Link to="/integrations" className="text-gray-400 hover:text-white transition-colors">Analytics</Link></li>
              <li><Link to="/integrations" className="text-gray-400 hover:text-white transition-colors">Integrations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm">Solutions</h4>
            <ul className="space-y-4 text-xs font-semibold">
              <li><Link to="/solutions" className="text-gray-400 hover:text-white transition-colors">Home Healthcare Agencies</Link></li>
              <li><Link to="/solutions" className="text-gray-400 hover:text-white transition-colors">Home Care Agencies</Link></li>
              <li><Link to="/solutions" className="text-gray-400 hover:text-white transition-colors">Skilled Nursing</Link></li>
              <li><Link to="/solutions" className="text-gray-400 hover:text-white transition-colors">Hospice Care</Link></li>
              <li><Link to="/solutions" className="text-gray-400 hover:text-white transition-colors">Assisted Living</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm">Global Platform</h4>
            <ul className="space-y-4 text-xs font-semibold">
              <li><Link to="/global" className="text-gray-400 hover:text-white transition-colors">Global Compliance</Link></li>
              <li><Link to="/global" className="text-gray-400 hover:text-white transition-colors">Multi-language</Link></li>
              <li><Link to="/security" className="text-gray-400 hover:text-white transition-colors">Security</Link></li>
              <li><Link to="/security" className="text-gray-400 hover:text-white transition-colors">Data Privacy</Link></li>
              <li><Link to="/security" className="text-gray-400 hover:text-white transition-colors">System Reliability</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm">Resources</h4>
            <ul className="space-y-4 text-xs font-semibold">
              <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/help" className="text-gray-400 hover:text-white transition-colors">Guides</Link></li>
              <li><Link to="/help" className="text-gray-400 hover:text-white transition-colors">Compliance Updates</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link to="/help" className="text-gray-400 hover:text-white transition-colors">Help Center</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
             <p className="text-gray-500 text-[10px] font-bold">
               © {new Date().getFullYear()} Cavient. All rights reserved.
             </p>
             <Link to="/about" className="text-gray-500 hover:text-white text-[10px] font-bold transition-colors">Company</Link>
             <Link to="/careers" className="text-gray-500 hover:text-white text-[10px] font-bold transition-colors">Careers</Link>
             <Link to="/contact" className="text-gray-500 hover:text-white text-[10px] font-bold transition-colors">Press</Link>
          </div>
          <div className="flex gap-8">
            <Link to="/privacy" className="text-gray-500 hover:text-white text-[10px] font-bold transition-colors uppercase">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-500 hover:text-white text-[10px] font-bold transition-colors uppercase">Terms of Use</Link>
            <Link to="/security" className="text-gray-500 hover:text-white text-[10px] font-bold transition-colors uppercase">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
