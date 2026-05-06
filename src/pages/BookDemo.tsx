import { motion } from 'motion/react';
import { Calendar, Clock, Video, Globe } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function BookDemo() {
  return (
    <div className="bg-white min-h-screen">
      <section className="pt-20 pb-24">
         <div className="section-container grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5">
               <motion.div {...fadeIn}>
                  <h1 className="text-4xl lg:text-5xl font-extrabold text-dark-navy mb-8 tracking-tight">Experience Christ-Centric Care. <br /><span className="text-primary-blue">Wait, wrong prompt.</span></h1>
                  <h1 className="text-4xl lg:text-5xl font-extrabold text-dark-navy mb-8 tracking-tight">Experience Cavient <br /><span className="text-primary-blue">Live in Action</span>.</h1>
                  <p className="text-lg text-text-secondary mb-12 leading-relaxed">
                     Join one of our solution architects for a personalized walkthrough of the Cavient platform.
                  </p>
                  
                  <div className="space-y-8">
                     <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue shrink-0"><Video size={20} /></div>
                        <div>
                           <p className="font-bold text-dark-navy">Personalized 1-on-1</p>
                           <p className="text-sm text-text-secondary">Tailored to your agency size and clinical focus.</p>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue shrink-0"><Clock size={20} /></div>
                        <div>
                           <p className="font-bold text-dark-navy">30 Minute Session</p>
                           <p className="text-sm text-text-secondary">Brief overview or deep dive. Your choice.</p>
                        </div>
                     </div>
                  </div>
               </motion.div>
            </div>

            <div className="lg:col-span-1 border-r border-border hidden lg:block h-full"></div>

            <div className="lg:col-span-6 bg-light-bg rounded-[2.5rem] p-8 lg:p-12 border border-border shadow-premium">
               <div className="bg-white rounded-2xl p-8 border border-border">
                  <div className="mb-8">
                     <h2 className="text-2xl font-bold mb-2">Book your time</h2>
                     <p className="text-sm text-text-secondary">Select a date to see available slots in your timezone.</p>
                  </div>
                  <div className="aspect-[4/3] flex flex-col items-center justify-center bg-light-bg rounded-xl text-gray-400 italic mb-8">
                     [Scheduling Calendar Embed]
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <button className="btn-secondary !text-xs !py-2">Eastern Time</button>
                     <button className="btn-secondary !text-xs !py-2">UTC +0</button>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
