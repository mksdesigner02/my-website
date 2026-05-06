import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';

export default function BlogPost() {
  return (
    <article className="bg-white pb-24">
      {/* Header */}
      <section className="pt-20 pb-16">
         <div className="max-w-4xl mx-auto px-4">
            <Link to="/blog" className="inline-flex items-center gap-2 text-text-secondary font-bold text-sm mb-12 hover:text-primary-blue transition-colors group">
               <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Blog
            </Link>
            <div className="flex items-center gap-3 mb-6">
               <span className="px-3 py-1 bg-primary-blue/10 text-primary-blue rounded-full text-[10px] font-bold uppercase tracking-widest">Technology</span>
               <span className="text-text-secondary text-sm flex items-center gap-1 font-medium"><Clock size={14} /> 6 min read</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-dark-navy mb-10 tracking-tight leading-tight">How AI is Transforming Home Healthcare in 2026</h1>
            
            <div className="flex items-center justify-between border-y border-border py-6">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-light-bg overflow-hidden border border-border">
                     <img src="https://i.pravatar.cc/100?u=sarah" alt="Author" className="w-full h-full object-cover" />
                  </div>
                  <div>
                     <p className="font-bold text-dark-navy">Dr. Sarah Chen</p>
                     <p className="text-xs text-text-secondary">Chief Medical Officer @ Cavient</p>
                  </div>
               </div>
               <div className="flex gap-3">
                  <ShareButton icon={<Twitter size={18} />} />
                  <ShareButton icon={<Facebook size={18} />} />
                  <ShareButton icon={<Linkedin size={18} />} />
               </div>
            </div>
         </div>
      </section>

      {/* Content */}
      <section className="max-w-3xl mx-auto px-4">
         <div className="aspect-video rounded-[3rem] overflow-hidden mb-16 border border-border">
            <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" />
         </div>
         <div className="prose prose-lg max-w-none text-text-secondary leading-relaxed space-y-8">
            <p className="text-lg text-text-primary font-medium">As the global landscape of home healthcare continues to evolve, the integration of Artificial Intelligence (AI) is no longer a luxury—it is a necessity for scalability and clinical excellence.</p>
            <p>In this article, we delve into the three primary ways AI is reshaping how care is delivered in the home setting, focusing on predictive analytics, automated documentation, and intelligent workforce management.</p>
            <h2 className="text-2xl font-bold text-dark-navy pt-4">1. Predictive Patient Outcomes</h2>
            <p>By analyzing vast amounts of clinical data in real-time, AI algorithms can now predict patient decline or hospitalization risks days before they manifest clinically. This allowing agencies to perform preventative interventions, significantly reducing readmission rates.</p>
            <blockquote className="border-l-4 border-primary-blue pl-8 italic text-xl text-dark-navy font-bold py-4">
               "The true power of AI in home health is its ability to give clinicians more time to care by removing the guesswork from clinical decision-making."
            </blockquote>
            <p>Cavient's proprietary clinical engine uses localized data models to ensure that predictions are relevant to specific regional patient demographics.</p>
         </div>
      </section>
    </article>
  );
}

function ShareButton({ icon }: { icon: React.ReactNode }) {
   return (
      <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-secondary hover:text-primary-blue hover:border-primary-blue transition-colors">
         {icon}
      </button>
   )
}
