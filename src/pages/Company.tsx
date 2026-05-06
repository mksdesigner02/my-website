import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Briefcase, Award, Globe } from 'lucide-react';

export default function Company() {
  return (
    <div className="bg-white pb-24">
      <section className="pt-20 pb-16 bg-light-bg/50 border-b border-border mb-16">
        <div className="section-container text-center">
           <h1 className="text-5xl lg:text-7xl font-extrabold text-dark-navy mb-6 tracking-tight">The Cavient <span className="text-primary-blue">Collective</span>.</h1>
           <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Learn more about our mission, our team, and our commitment to global healthcare excellence.
           </p>
        </div>
      </section>

      <section className="section-container">
         <div className="grid md:grid-cols-2 gap-8">
            <CompanyLinkCard 
               title="About Us"
               desc="Our journey from a small clinic in SF to a global platform."
               icon={<Award />}
               link="/about"
            />
            <CompanyLinkCard 
               title="Careers"
               desc="Join our diverse team of engineers and care experts."
               icon={<Briefcase />}
               link="/careers"
            />
            <CompanyLinkCard 
               title="Security"
               desc="Enterprise-grade protection for institutional and patient data."
               icon={<Globe />}
               link="/security"
            />
            <CompanyLinkCard 
               title="Contact Us"
               desc="Get in touch with our global support and sales teams."
               icon={<Users />}
               link="/contact"
            />
         </div>
      </section>
    </div>
  );
}

function CompanyLinkCard({ title, desc, icon, link }: { title: string, desc: string, icon: React.ReactNode, link: string }) {
   return (
      <Link to={link} className="p-10 bg-white border border-border rounded-[2.5rem] hover:shadow-premium transition-all flex flex-col items-start gap-6 group">
         <div className="w-14 h-14 rounded-2xl bg-primary-blue/5 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-colors">
            {icon}
         </div>
         <div>
            <h3 className="text-2xl font-bold text-dark-navy mb-3 group-hover:text-primary-blue transition-colors">{title}</h3>
            <p className="text-text-secondary leading-relaxed mb-6">{desc}</p>
            <span className="flex items-center gap-2 font-bold text-primary-blue">
               Explore <ArrowRight size={18} />
            </span>
         </div>
      </Link>
   )
}
