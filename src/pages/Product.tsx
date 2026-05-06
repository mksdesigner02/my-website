import React from 'react';
import { motion } from 'motion/react';
import { Layout, ClipboardList, CreditCard, Users, LineChart, Globe, Shovel, ShieldCheck } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Product() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-white pt-20 pb-24 overflow-hidden">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-dark-navy mb-8 tracking-tight">
                One Platform. <span className="text-primary-blue">Total Control</span> of Your Care Delivery.
              </h1>
              <p className="text-xl text-text-secondary mb-10 leading-relaxed">
                Cavient replaces fragmented legacy software with a single, modern ecosystem that manages every aspect of your healthcare operation.
              </p>
              <div className="flex gap-4">
                 <button className="btn-primary">Request Live Demo</button>
                 <button className="btn-secondary">View Enterprise Plans</button>
              </div>
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, x: 100 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="relative"
            >
               <div className="bg-light-bg rounded-[3rem] p-8 border border-border shadow-2xl">
                  <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                     <div className="flex justify-between items-center mb-6">
                        <div className="h-4 w-32 bg-light-bg rounded"></div>
                        <div className="flex gap-2">
                           <div className="h-8 w-20 bg-primary-blue/10 rounded-full"></div>
                        </div>
                     </div>
                     <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                           <div key={i} className="flex items-center gap-4 border-b border-light-bg pb-4 last:border-0 last:pb-0">
                              <div className="w-10 h-10 bg-light-bg rounded-full"></div>
                              <div className="flex-grow space-y-1">
                                 <div className="h-2 w-1/3 bg-light-bg rounded"></div>
                                 <div className="h-2 w-1/2 bg-light-bg rounded"></div>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-24 bg-light-bg/30">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-20">
             <h2 className="text-4xl font-bold text-dark-navy mb-6 tracking-tight">Enterprise Infrastructure for Modern Care</h2>
             <p className="text-lg text-text-secondary">Modular, scalable, and built for the complexities of global home healthcare.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
             <ModuleCard 
               icon={<ClipboardList />}
               title="EHR & Clinical"
               points={['Smart Charting', 'OASIS-E Workflow', 'Telehealth Bridge', 'Medication Management']}
             />
             <ModuleCard 
               icon={<CreditCard />}
               title="Billing & RCM"
               points={['Automated Claims', 'Electronic Remits', 'Revenue Cycle AI', 'Global Tax Compliance']}
             />
             <ModuleCard 
               icon={<Users />}
               title="Workforce"
               points={['AI Scheduling', 'Credential Tracker', 'Mobile Nurse App', 'Visit Verification']}
             />
             <ModuleCard 
               icon={<LineChart />}
               title="BI & Analytics"
               points={['Custom Reporting', 'Outcome Prediction', 'Financial Forecast', 'Data Export API']}
             />
          </div>
        </div>
      </section>

      {/* Deep Dive Sections */}
      <section id="ehr" className="py-24 bg-white">
         <div className="section-container grid lg:grid-cols-2 gap-20 items-center">
            <motion.div {...fadeIn}>
               <h3 className="text-sm font-bold text-primary-blue uppercase tracking-widest mb-4">Clinical Excellence</h3>
               <h2 className="text-4xl font-bold text-dark-navy mb-6 leading-tight">Better outcomes start with better clinical tools.</h2>
               <p className="text-lg text-text-secondary mb-8">Reduce documentation time by over 40% with our smart charting interfaces that guide clinicians through complex assessments without the heavy friction.</p>
               <ul className="space-y-4">
                  {['Automated OASIS-E data validation', 'Real-time clinician communication', 'Point-of-care signature capture', 'Offline charting capabilities'].map(item => (
                     <li key={item} className="flex items-center gap-3 text-text-primary font-medium">
                        <ShieldCheck className="text-primary-blue" size={20} />
                        {item}
                     </li>
                  ))}
               </ul>
            </motion.div>
            <div className="bg-dark-navy rounded-[2.5rem] p-10 h-[400px] shadow-2xl flex items-center justify-center text-white/20 italic">
               [Clinical Module Mockup]
            </div>
         </div>
      </section>
    </div>
  );
}

function ModuleCard({ icon, title, points }: { icon: React.ReactNode, title: string, points: string[] }) {
  return (
    <motion.div 
      {...fadeIn}
      className="p-8 bg-white border border-border rounded-[2rem] hover:shadow-premium transition-all"
    >
      <div className="w-12 h-12 rounded-xl bg-primary-blue/10 flex items-center justify-center text-primary-blue mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-text-primary mb-6">{title}</h3>
      <ul className="space-y-3">
        {points.map(point => (
          <li key={point} className="flex items-center gap-2 text-sm text-text-secondary">
             <div className="w-1.5 h-1.5 rounded-full bg-primary-blue/30"></div>
             {point}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
