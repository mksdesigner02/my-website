import { motion } from 'motion/react';
import { Check, Info, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Pricing() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="pt-20 pb-16 text-center">
        <div className="section-container">
           <motion.div {...fadeIn}>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-dark-navy mb-6 tracking-tight">Flexible Pricing for <span className="text-primary-blue">Scale</span>.</h1>
              <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
                Choose the plan that fits your current operational size and upgrade as you grow globally.
              </p>
           </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-24">
         <div className="section-container">
            <div className="grid lg:grid-cols-3 gap-8 items-stretch">
               <PricingCard 
                  tier="Standard"
                  price="$249"
                  desc="Ideal for small to mid-sized local agencies."
                  features={[
                     'Up to 50 patients',
                     'Standard EHR workflow',
                     'Mobile Clinician App',
                     'Core Billing Module',
                     'Email Support'
                  ]}
               />
               <PricingCard 
                  tier="Business"
                  featured
                  price="$599"
                  desc="Optimized for multi-location agencies and growth."
                  features={[
                     'Up to 250 patients',
                     'Advanced Clinical AI',
                     'OASIS Validation Suite',
                     'RCM & Claims Scrubbing',
                     'Priority Support',
                     'API Integration access'
                  ]}
               />
               <PricingCard 
                  tier="Enterprise"
                  price="Custom"
                  desc="Built for global hospital groups and heavy volume."
                  features={[
                     'Unlimited patients',
                     'Multi-country instances',
                     'Full Global Compliance',
                     'White-label options',
                     'Dedicated Success Manager',
                     'SLA Guarantees'
                  ]}
                  ctaText="Contact Sales"
                  ctaLink="/contact"
               />
            </div>

            <div className="mt-16 text-center">
               <p className="text-text-secondary flex items-center justify-center gap-2 mb-8">
                  <Info size={16} className="text-primary-blue" />
                  All plans include HIPAA compliance, data backups, and standard system updates.
               </p>
               <div className="inline-flex flex-col sm:flex-row items-center gap-8 px-12 py-8 bg-light-bg rounded-[2rem] border border-border">
                  <div className="text-left">
                     <p className="font-bold text-dark-navy mb-1 text-lg">Looking for NGO or educational rates?</p>
                     <p className="text-sm text-text-secondary">We support non-profits in the healthcare space.</p>
                  </div>
                  <Link to="/contact" className="text-primary-blue font-bold flex items-center gap-2 hover:gap-3 transition-all">
                     Learn More <ArrowRight size={20} />
                  </Link>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}

function PricingCard({ tier, price, desc, features, featured = false, ctaText = "Get Started", ctaLink = "/book-demo" }: { tier: string, price: string, desc: string, features: string[], featured?: boolean, ctaText?: string, ctaLink?: string }) {
  return (
    <motion.div 
      {...fadeIn}
      className={`p-10 rounded-[2.5rem] border flex flex-col justify-between transition-all hover:shadow-premium ${featured ? 'bg-dark-navy text-white border-dark-navy shadow-2xl scale-105 z-10' : 'bg-white text-text-primary border-border'}`}
    >
      <div>
         <div className="flex justify-between items-center mb-8">
            <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${featured ? 'bg-primary-blue text-white' : 'bg-primary-blue/10 text-primary-blue'}`}>
               {tier}
            </span>
            {featured && <span className="text-[10px] font-bold text-primary-light uppercase tracking-widest text-primary-blue">Most Popular</span>}
         </div>
         <div className="flex items-baseline gap-1 mb-6">
            <span className="text-5xl font-black">{price}</span>
            {price !== 'Custom' && <span className={`text-sm ${featured ? 'text-gray-400' : 'text-text-secondary'}`}>/month</span>}
         </div>
         <p className={`text-sm mb-10 leading-relaxed ${featured ? 'text-gray-400' : 'text-text-secondary'}`}>{desc}</p>
         
         <div className="space-y-4 mb-12">
            {features.map(f => (
               <div key={f} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${featured ? 'bg-primary-blue/30 text-primary-blue' : 'bg-primary-blue/10 text-primary-blue'}`}>
                     <Check size={12} strokeWidth={4} />
                  </div>
                  <span className={`text-sm font-medium ${featured ? 'text-white' : 'text-text-primary'}`}>{f}</span>
               </div>
            ))}
         </div>
      </div>

      <Link to={ctaLink} className={`py-4 px-8 rounded-full font-bold text-center transition-all active:scale-95 ${featured ? 'bg-primary-blue text-white hover:bg-blue-600' : 'bg-white border border-border text-text-primary hover:bg-light-bg'}`}>
         {ctaText}
      </Link>
    </motion.div>
  );
}
