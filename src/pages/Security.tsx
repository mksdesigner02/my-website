import { motion } from 'motion/react';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Security() {
  return (
    <div className="bg-white pb-24">
      {/* Hero */}
      <section className="pt-20 pb-16 bg-light-bg/50 border-b border-border">
        <div className="section-container text-center">
           <motion.div {...fadeIn}>
              <div className="w-16 h-16 bg-primary-blue/10 rounded-2xl flex items-center justify-center text-primary-blue mx-auto mb-8">
                 <ShieldCheck size={32} />
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-dark-navy mb-6 tracking-tight">Security & <span className="text-primary-blue">Trust</span>.</h1>
              <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                Protecting institutional and patient data is our highest priority. We maintain the highest standards of international healthcare security.
              </p>
           </motion.div>
        </div>
      </section>

      <section className="py-24">
         <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
               <div>
                  <h2 className="text-3xl font-bold text-dark-navy mb-8">Infrastructure Hardening</h2>
                  <p className="text-lg text-text-secondary mb-12 leading-relaxed">
                     Cavient's architecture is designed with a zero-trust model, ensuring that every request is authenticated, authorized, and encrypted.
                  </p>
                  <div className="space-y-6">
                     <SecurityFeature title="AES-256 Encryption" desc="All data is encrypted at rest and in transit using industry-leading protocols." />
                     <SecurityFeature title="SSO & MFA Support" desc="Support for SAML, Okta, and multi-factor authentication across all users." />
                     <SecurityFeature title="Automatic Auditing" desc="Full immutable trail of every action taken within the platform." />
                  </div>
               </div>
               <div className="bg-dark-navy rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--color-primary-blue)_0%,_transparent_50%)] opacity-20"></div>
                  <div className="relative z-10 grid grid-cols-2 gap-4">
                     {['HIPAA', 'GDPR', 'SOC 2', 'ISO 27001'].map(cert => (
                        <div key={cert} className="p-8 bg-white/5 border border-white/10 rounded-2xl text-center">
                           <p className="text-white font-bold">{cert}</p>
                           <p className="text-xs text-gray-400 mt-2">Certified & Audited</p>
                        </div>
                     ))}
                  </div>
               </div>
            </div>

            <div className="p-12 lg:p-20 bg-light-bg rounded-[3rem] border border-border">
               <div className="max-w-2xl mx-auto text-center">
                  <h2 className="text-3xl font-bold mb-8">Data Privacy Commitment</h2>
                  <p className="text-text-secondary mb-10 leading-relaxed text-lg">
                     We never sell patient data. Our business model is based on excellence in software, not the monetization of information.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                     <button className="btn-primary">View Privacy Policy</button>
                     <button className="btn-secondary">Request Security Docs</button>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}

function SecurityFeature({ title, desc }: { title: string, desc: string }) {
   return (
      <div className="flex gap-4">
         <div className="shrink-0"><CheckCircle className="text-primary-blue" size={24} /></div>
         <div>
            <h4 className="font-bold text-lg mb-1">{title}</h4>
            <p className="text-text-secondary text-sm">{desc}</p>
         </div>
      </div>
   )
}
