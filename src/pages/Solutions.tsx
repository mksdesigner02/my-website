import React from 'react';
import { motion } from 'motion/react';
import { Home, Heart, Activity, Building2, ShieldCheck, Users } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Solutions() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-dark-navy py-20 lg:py-32 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--color-primary-blue)_0%,_transparent_40%)] opacity-10"></div>
        <div className="section-container relative z-10">
           <motion.div {...fadeIn} className="max-w-3xl">
              <h1 className="text-5xl lg:text-7xl font-extrabold text-white mb-8 tracking-tight">
                Solutions for Every <span className="text-primary-blue">Care Vision</span>.
              </h1>
              <p className="text-xl text-gray-400 mb-0 leading-relaxed">
                Whether you are a local agency or a global enterprise, Cavient provides the tailored framework required to deliver clinical excellence and operational efficiency.
              </p>
           </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 bg-white">
         <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-8">
               <SolutionBigCard 
                  title="Home Health Agencies"
                  description="Optimize your agency with tools built for clinician efficiency and back-office accuracy."
                  icon={<Home size={32} />}
                  features={['Automated Scheduling', 'OASIS-E Validation', 'Real-time Billing', 'Patient Portal']}
               />
               <SolutionBigCard 
                  title="Hospice Providers"
                  description="Prioritize compassion with tools that simplify documentation and support bereavement care."
                  icon={<Heart size={32} />}
                  features={['Hospice Documentation', 'Pharmacy Integration', 'GIP/Respite Tools', 'Family Communication']}
               />
               <SolutionBigCard 
                  title="Skilled Nursing"
                  description="Manage transitions and long-term care with a unified medical record system."
                  icon={<Activity size={32} />}
                  features={['Electronic Medication (eMAR)', 'Treatment Records', 'Facility Analytics', 'Staff Management']}
               />
               <SolutionBigCard 
                  title="Enterprise Operations"
                  description="Consolidate multi-agency oversight into a single visual command center."
                  icon={<Building2 size={32} />}
                  features={['Multi-entity Oversight', 'Global Benchmarking', 'Enterprise Security', 'Centralized Admin']}
               />
            </div>
         </div>
      </section>

      {/* Trust */}
      <section className="py-24 bg-light-bg">
         <div className="section-container border border-border rounded-[3rem] bg-white p-12 lg:p-20 shadow-sm overflow-hidden relative">
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
               <div>
                  <h2 className="text-4xl font-bold text-dark-navy mb-6">Designed for Security & HIPAA Compliance.</h2>
                  <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                    Protecting patient data is not just a feature—it's our foundation. We employ enterprise-grade encryption and rigorous security protocols.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 bg-light-bg rounded-2xl flex items-center gap-3">
                        <ShieldCheck className="text-primary-blue" />
                        <span className="font-bold text-sm">HIPAA Compliant</span>
                     </div>
                     <div className="p-4 bg-light-bg rounded-2xl flex items-center gap-3">
                        <ShieldCheck className="text-primary-blue" />
                        <span className="font-bold text-sm">GDPR Ready</span>
                     </div>
                     <div className="p-4 bg-light-bg rounded-2xl flex items-center gap-3">
                        <ShieldCheck className="text-primary-blue" />
                        <span className="font-bold text-sm">SOC 2 Type II</span>
                     </div>
                     <div className="p-4 bg-light-bg rounded-2xl flex items-center gap-3">
                        <ShieldCheck className="text-primary-blue" />
                        <span className="font-bold text-sm">ISO 27001</span>
                     </div>
                  </div>
               </div>
               <div className="flex justify-center">
                  <div className="w-80 h-80 rounded-full bg-primary-blue/5 flex items-center justify-center p-12">
                     <ShieldCheck size={120} className="text-primary-blue/20" />
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}

function SolutionBigCard({ title, description, icon, features }: { title: string, description: string, icon: React.ReactNode, features: string[] }) {
  return (
    <motion.div 
      {...fadeIn}
      className="p-10 bg-white border border-border rounded-[2.5rem] hover:bg-light-bg/30 transition-all flex flex-col items-start gap-8 group"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary-blue/10 flex items-center justify-center text-primary-blue group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
         <h3 className="text-2xl font-bold text-text-primary mb-4">{title}</h3>
         <p className="text-text-secondary leading-relaxed mb-8">{description}</p>
         <div className="flex flex-wrap gap-3">
            {features.map(f => (
               <span key={f} className="px-4 py-2 bg-white border border-border rounded-full text-xs font-bold text-text-primary shadow-sm hover:border-primary-blue transition-colors">{f}</span>
            ))}
         </div>
      </div>
    </motion.div>
  );
}
