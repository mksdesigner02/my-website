import { motion } from 'motion/react';
import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const jobs = [
  { id: 1, title: 'Senior React Engineer', dept: 'Product & Engineering', location: 'San Francisco / Remote', type: 'Full-time' },
  { id: 2, title: 'Clinical Product Manager', dept: 'Product Solutions', location: 'London / Hybrid', type: 'Full-time' },
  { id: 3, title: 'Account Executive - Enterprise', dept: 'Sales', location: 'Austin / Remote', type: 'Full-time' },
  { id: 4, title: 'Implementation Specialist', dept: 'Customer Success', location: 'New York / Hybrid', type: 'Full-time' }
];

export default function Careers() {
  return (
    <div className="bg-white pb-24">
      {/* Hero */}
      <section className="pt-20 pb-32 bg-dark-navy text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,_var(--color-primary-blue)_0%,_transparent_40%)] opacity-20"></div>
        <div className="section-container relative z-10 text-center">
          <motion.div {...fadeIn} className="max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-7xl font-extrabold mb-8 tracking-tight">Help us redefine <br /><span className="text-primary-blue">the future of care</span>.</h1>
            <p className="text-xl text-gray-400 leading-relaxed mb-12">
               We're a global team of clinicians, engineers, and dreamers building the infrastructure that powers home healthcare across the globe.
            </p>
            <div className="flex justify-center gap-4">
               <button className="btn-primary px-10">View Open Roles</button>
               <button className="btn-secondary !bg-transparent !text-white border-white/20 hover:!bg-white/5">Our Values</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-24">
         <div className="section-container grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
               <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-square bg-light-bg rounded-3xl overflow-hidden"><img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-80" /></div>
                  <div className="aspect-square bg-light-bg rounded-3xl overflow-hidden mt-8"><img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-80" /></div>
               </div>
            </div>
            <div className="order-1 lg:order-2">
               <h2 className="text-4xl font-bold mb-8">Work that matters.</h2>
               <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                  At Cavient, you'll be part of a team that directly impacts the quality of life for millions of elderly and vulnerable patients worldwide. We value autonomy, empathy, and technical excellence.
               </p>
               <ul className="space-y-4 mb-10">
                  {['Competitive salary & equity packages', 'Flexible remote-first culture', 'Healthcare & mental wellness support', 'Continuous learning budget'].map(v => (
                     <li key={v} className="flex items-center gap-3 font-bold text-dark-navy">
                        <div className="w-2 h-2 rounded-full bg-primary-blue"></div>
                        {v}
                     </li>
                  ))}
               </ul>
            </div>
         </div>
      </section>

      {/* Job List */}
      <section className="py-24 bg-light-bg/50">
         <div className="section-container">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-bold tracking-tight">Open Opportunities</h2>
            </div>
            <div className="max-w-4xl mx-auto space-y-4">
               {jobs.map(job => (
                  <motion.div 
                     key={job.id} 
                     {...fadeIn}
                     className="bg-white p-8 rounded-[2rem] border border-border flex flex-col md:flex-row justify-between items-start md:items-center hover:shadow-premium transition-all group cursor-pointer"
                  >
                     <div>
                        <p className="text-xs font-bold text-primary-blue uppercase tracking-widest mb-2">{job.dept}</p>
                        <h3 className="text-xl font-bold text-dark-navy group-hover:text-primary-blue transition-colors mb-4 md:mb-0">{job.title}</h3>
                     </div>
                     <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 text-text-secondary text-sm font-medium shrink-0">
                        <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock size={14} /> {job.type}</span>
                        <div className="w-10 h-10 rounded-full bg-primary-blue/5 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-all">
                           <ArrowRight size={20} />
                        </div>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
