import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Award, BarChart, Users, Heart } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function WhyCavient() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="pt-20 pb-24 border-b border-border">
        <div className="section-container text-center">
          <motion.div {...fadeIn} className="max-w-3xl mx-auto">
            <h1 className="text-5xl lg:text-6xl font-extrabold text-dark-navy mb-8 tracking-tight">The Modern Standard for <span className="text-primary-blue">Care Success</span>.</h1>
            <p className="text-xl text-text-secondary leading-relaxed">
               We didn't just build software. We built a system that elevates the dignity of care for both the clinician and the patient.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
         <div className="section-container">
            <div className="grid md:grid-cols-3 gap-12">
               <ValueBox 
                  icon={<Target className="text-primary-blue" />}
                  title="Uncompromising Mission"
                  desc="To empower healthcare organizations with the world's most intelligent care delivery platform."
               />
               <ValueBox 
                  icon={<Eye className="text-primary-blue" />}
                  title="Forward-Looking Vision"
                  desc="A world where every person has access to high-quality, data-driven home healthcare regardless of geography."
               />
               <ValueBox 
                  icon={<Award className="text-primary-blue" />}
                  title="Quality Obsession"
                  desc="Every line of code and clinical module is designed to improve measurable patient outcomes."
               />
            </div>
         </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-light-bg/50">
         <div className="section-container text-center">
            <div className="grid md:grid-cols-4 gap-8">
               <Stat num="98%" label="Customer Satisfaction" />
               <Stat num="40%" label="Reduction in Doc Time" />
               <Stat num="15M+" label="Visits Managed" />
               <Stat num="25+" label="Countries Supported" />
            </div>
         </div>
      </section>

      {/* Founders/Team CTA */}
      <section className="py-24">
         <div className="section-container bg-dark-navy rounded-[3rem] p-12 lg:p-24 overflow-hidden relative">
            <div className="relative z-10 max-w-2xl">
               <h2 className="text-4xl font-bold text-white mb-8 tracking-tight leading-tight">Built by clinicians, for clinicians.</h2>
               <p className="text-lg text-gray-400 mb-10 leading-relaxed">
                  Our leadership team consists of former home health administrators and enterprise tech pioneers who saw the need for a truly modern global solution.
               </p>
               <button className="btn-primary px-10">Meet the Team</button>
            </div>
            <div className="absolute top-0 right-0 h-full w-1/3 bg-white/5 flex items-center justify-center p-12 text-white/5 font-black text-9xl">
               TEAM
            </div>
         </div>
      </section>
    </div>
  );
}

function ValueBox({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
   return (
      <div className="p-8 rounded-[2rem] border border-border bg-white hover:shadow-premium transition-all">
         <div className="w-12 h-12 rounded-xl bg-primary-blue/5 flex items-center justify-center mb-6">{icon}</div>
         <h3 className="font-bold text-xl mb-4">{title}</h3>
         <p className="text-text-secondary leading-relaxed">{desc}</p>
      </div>
   )
}

function Stat({ num, label }: { num: string, label: string }) {
   return (
      <div className="p-8 bg-white border border-border rounded-2xl">
         <p className="text-4xl font-black text-primary-blue mb-2">{num}</p>
         <p className="text-sm font-bold text-text-secondary uppercase tracking-widest">{label}</p>
      </div>
   )
}
