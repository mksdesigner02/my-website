import { motion } from 'motion/react';
import { Blocks, Link2, Zap, ArrowRight } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Integrations() {
  return (
    <div className="bg-white pb-24">
      {/* Hero */}
      <section className="pt-20 pb-32 border-b border-border">
        <div className="section-container text-center">
          <motion.div {...fadeIn} className="max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-7xl font-extrabold text-dark-navy mb-8 tracking-tight">Connect with <span className="text-primary-blue">Everything</span>.</h1>
            <p className="text-xl text-text-secondary leading-relaxed mb-12">
               Cavient's open API and native integrations connect your care delivery with leading HIEs, pharmacy systems, and enterprise business tools.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 opacity-50 contrast-125 saturate-0">
               {['Salesforce', 'Okta', 'Slack', 'Epic', 'Cerner', 'GCP', 'AWS', 'Azure', 'Stripe', 'Twilio', 'Zoom', 'Workday'].map(l => (
                  <div key={l} className="p-6 bg-light-bg rounded-2xl flex items-center justify-center font-bold text-dark-navy text-xs tracking-tighter border border-border">
                     {l}
                  </div>
               ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Direct Connect */}
      <section className="py-24">
         <div className="section-container grid lg:grid-cols-2 gap-20 items-center">
            <div>
               <h2 className="text-4xl font-bold mb-8 tracking-tight">Native interoperability.</h2>
               <p className="text-lg text-text-secondary mb-12 leading-relaxed">
                  Stop managing disjointed exports and manual uploads. Our native connectors ensure data flows automatically between Cavient and your critical healthcare infrastructure.
               </p>
               <div className="grid gap-6">
                  <IntegrationFeature title="Pharmacy Systems" desc="E-prescribing and medication history syncing directly in the EHR." />
                  <IntegrationFeature title="Billing Clearinghouses" desc="Direct bidirectional claims processing for over 5,000 payers." />
                  <IntegrationFeature title="Telehealth Platforms" desc="Launch visits and auto-sync recordings into patient charts." />
               </div>
            </div>
            <div className="p-12 bg-dark-navy rounded-[3rem] shadow-2xl relative overflow-hidden flex items-center justify-center min-h-[400px]">
               <div className="p-10 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                  <pre className="text-xs text-blue-300 font-mono">
{`GET /api/v1/patients/{{id}}/vitals
{
  "heart_rate": 72,
  "blood_pressure": "120/80",
  "source": "Connected_Monitor",
  "last_synced": "2026-05-06T11:15:00Z"
}`}
                  </pre>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}

function IntegrationFeature({ title, desc }: { title: string, desc: string }) {
   return (
      <div className="flex gap-4">
         <div className="shrink-0 w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue">
            <Zap size={20} />
         </div>
         <div>
            <h4 className="font-bold text-lg mb-1">{title}</h4>
            <p className="text-sm text-text-secondary">{desc}</p>
         </div>
      </div>
   )
}
