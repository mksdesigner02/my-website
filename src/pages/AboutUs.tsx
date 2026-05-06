import { motion } from 'motion/react';
import { Target, Users, MapPin, Award } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function AboutUs() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="pt-20 pb-32 overflow-hidden relative">
        <div className="section-container text-center">
          <motion.div {...fadeIn} className="max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-7xl font-extrabold text-dark-navy mb-8 tracking-tight leading-tight">
              A Global Mission for <span className="text-primary-blue">Local Care</span>.
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed mb-0">
               Cavient was born from a simple observation: home healthcare technology was stuck in the past while the demand for home care was accelerating into the future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Visual */}
      <section className="pb-24">
         <div className="section-container">
            <div className="aspect-[21/9] rounded-[3rem] overflow-hidden border border-border shadow-2xl relative">
               <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-dark-navy/20"></div>
            </div>
         </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-light-bg/50">
         <div className="section-container grid lg:grid-cols-2 gap-20">
            <div>
               <h2 className="text-3xl font-bold mb-8">Our Story</h2>
               <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
                  <p>In 2018, our founders—a mix of home health veterans and enterprise software engineers—saw that agencies were struggling with disjointed systems that hindered clinician morale and patient outcomes.</p>
                  <p>They set out to build a platform that didn't just digitize clinical records but actively helped clinicians deliver better care through intelligent workflows and real-time data.</p>
                  <p>Today, Cavient powers hundreds of agencies across 25+ countries, consistently ranking as the #1 unified platform for home health and hospice operations.</p>
               </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
               <div className="p-8 bg-white rounded-3xl border border-border shadow-sm">
                  <p className="text-4xl font-black text-primary-blue mb-2">2018</p>
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Year Founded</p>
               </div>
               <div className="p-8 bg-white rounded-3xl border border-border shadow-sm">
                  <p className="text-4xl font-black text-primary-blue mb-2">350+</p>
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Global Team</p>
               </div>
               <div className="p-8 bg-white rounded-3xl border border-border shadow-sm">
                  <p className="text-4xl font-black text-primary-blue mb-2">1,200+</p>
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Customers</p>
               </div>
               <div className="p-8 bg-white rounded-3xl border border-border shadow-sm">
                  <p className="text-4xl font-black text-primary-blue mb-2">$0</p>
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Patient Data Sold</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
