import React from 'react';
import { motion } from 'motion/react';
import { Globe, ShieldCheck, Languages, Zap, Smartphone, Server } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function GlobalPlatform() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-white pt-20 pb-32">
        <div className="section-container text-center">
          <motion.div {...fadeIn} className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-blue/10 text-primary-blue text-sm font-bold mb-8">
               <Globe size={16} /> <span>Built for Global Scale</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-dark-navy mb-8 tracking-tight">One Platform. <span className="text-primary-blue">Every Nation.</span></h1>
            <p className="text-xl text-text-secondary leading-relaxed mb-12">
               Cavient is the only home healthcare platform designed from the ground up to support multi-country operations with native compliance, localization, and data residency tools.
            </p>
            <div className="relative aspect-video bg-light-bg rounded-[3rem] border border-border shadow-2xl overflow-hidden flex items-center justify-center p-20 italic text-gray-400">
               [Global Infrastructure Visualization - Interactive 3D Globe]
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-dark-navy text-white relative">
         <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
               <div>
                  <h2 className="text-4xl font-bold mb-8 tracking-tight">Localization without the complexity.</h2>
                  <p className="text-lg text-gray-400 mb-12 leading-relaxed">
                     Deploying in a new country shouldn't mean starting from scratch. Our platform handles the heavy lifting of localized healthcare regulations, so you can focus on care.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-8">
                     <Benefit icon={<Languages />} title="Multi-Language" desc="UI and clinical documentation available in 15+ major global languages." />
                     <Benefit icon={<ShieldCheck />} title="Local Compliance" desc="Automated tax, privacy, and clinical reporting for each target market." />
                     <Benefit icon={<Server />} title="Data Residency" desc="Keep patient data within national borders using our global cloud regions." />
                     <Benefit icon={<Zap />} title="Currency Logic" desc="Native multi-currency billing and revenue cycle management." />
                  </div>
               </div>
               <div className="relative bg-white/5 rounded-3xl p-10 border border-white/5">
                  <div className="space-y-6">
                     <div className="h-2 w-1/4 bg-blue-600 rounded"></div>
                     <div className="space-y-3">
                        <div className="h-10 bg-white/10 rounded-xl"></div>
                        <div className="h-10 bg-white/10 rounded-xl"></div>
                        <div className="h-10 bg-white/10 rounded-xl"></div>
                     </div>
                     <div className="pt-6 border-t border-white/10">
                        <div className="grid grid-cols-3 gap-4">
                           <div className="h-20 bg-white/5 rounded-xl border border-white/5"></div>
                           <div className="h-20 bg-white/5 rounded-xl border border-white/5"></div>
                           <div className="h-20 bg-white/5 rounded-xl border border-white/5"></div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}

function Benefit({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
   return (
      <div className="space-y-4">
         <div className="text-primary-blue">{icon}</div>
         <h3 className="font-bold text-lg">{title}</h3>
         <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
      </div>
   )
}
