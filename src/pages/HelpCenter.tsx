import React from 'react';
import { motion } from 'motion/react';
import { Search, Book, MessageCircle, HelpCircle, FileText } from 'lucide-react';

export default function HelpCenter() {
  return (
    <div className="bg-white pb-24">
      {/* Header */}
      <section className="pt-20 pb-16 bg-primary-blue text-white overflow-hidden relative">
        <div className="section-container relative z-10 text-center">
           <h1 className="text-4xl lg:text-5xl font-extrabold mb-8">How can we help?</h1>
           <div className="max-w-2xl mx-auto relative">
              <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-gray-400">
                 <Search size={22} />
              </div>
              <input 
                 type="text" 
                 className="w-full bg-white border border-transparent rounded-2xl py-6 pl-16 pr-6 text-dark-navy focus:outline-none shadow-2xl" 
                 placeholder="Search for articles, guides, and tutorials..." 
              />
           </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24">
         <div className="section-container">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
               <HelpCard icon={<Book />} title="Getting Started" desc="Fundamental guides to get your agency live on Cavient." />
               <HelpCard icon={<FileText />} title="Clinical Modules" desc="Detailed documentation on e-charting and assessments." />
               <HelpCard icon={<HelpCircle />} title="Billing & RCM" desc="Financial workflows, clearinghouse setup, and reporting." />
               <HelpCard icon={<MessageCircle />} title="Support Tickets" desc="Track and manage your existing support requests." />
            </div>

            <div className="mt-20 p-12 bg-light-bg rounded-[3rem] border border-border flex flex-col lg:flex-row items-center justify-between gap-12">
               <div>
                  <h2 className="text-3xl font-bold mb-4">Can't find what you need?</h2>
                  <p className="text-lg text-text-secondary">Our support architects are available for a live chat Monday through Friday.</p>
               </div>
               <button className="btn-primary px-12 py-5 text-lg">Contact Support</button>
            </div>
         </div>
      </section>
    </div>
  );
}

function HelpCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
   return (
      <div className="p-8 bg-white border border-border rounded-[2rem] hover:shadow-premium transition-all group cursor-pointer">
         <div className="w-12 h-12 rounded-xl bg-primary-blue/5 flex items-center justify-center text-primary-blue mb-6 group-hover:bg-primary-blue group-hover:text-white transition-colors">
            {icon}
         </div>
         <h3 className="font-bold text-lg mb-3 tracking-tight">{title}</h3>
         <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
      </div>
   )
}
