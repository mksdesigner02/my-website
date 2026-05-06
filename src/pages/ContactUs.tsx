import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function ContactUs() {
  return (
    <div className="bg-white pb-24">
      {/* Hero */}
      <section className="pt-20 pb-16 bg-light-bg/50 border-b border-border">
        <div className="section-container text-center">
           <motion.div {...fadeIn}>
              <h1 className="text-4xl lg:text-6xl font-bold text-dark-navy mb-6 tracking-tight">Talk to our <span className="text-primary-blue">care experts</span>.</h1>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                Discover how Cavient can optimize your healthcare operations globally. We usually respond within 2 business hours.
              </p>
           </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-container">
           <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-5">
                 <h2 className="text-3xl font-bold mb-8">How can we help?</h2>
                 <div className="grid gap-8">
                    <ContactDetail 
                       icon={<MessageSquare className="text-primary-blue" />}
                       title="Support & Success"
                       desc="Need help with your current platform? Our team is available 24/7."
                       email="support@cavient.com"
                    />
                    <ContactDetail 
                       icon={<Send className="text-primary-blue" />}
                       title="Sales & Enterprise"
                       desc="Ready to grow? Chat with our partnership leads about scaling up."
                       email="sales@cavient.com"
                    />
                    <div className="pt-8 border-t border-border flex gap-8">
                       <div className="flex items-center gap-2 text-sm font-bold text-text-secondary">
                          <MapPin size={16} /> San Francisco, CA
                       </div>
                       <div className="flex items-center gap-2 text-sm font-bold text-text-secondary">
                          <MapPin size={16} /> London, UK
                       </div>
                    </div>
                 </div>
              </div>

              <div className="lg:col-span-7">
                 <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="p-10 bg-white border border-border shadow-premium rounded-[2.5rem]"
                 >
                    <form className="grid sm:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">Full Name</label>
                          <input type="text" className="w-full bg-light-bg border border-transparent rounded-xl p-4 focus:bg-white focus:border-primary-blue outline-none transition-all" placeholder="John Doe" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">Work Email</label>
                          <input type="email" className="w-full bg-light-bg border border-transparent rounded-xl p-4 focus:bg-white focus:border-primary-blue outline-none transition-all" placeholder="john@agency.com" />
                       </div>
                       <div className="space-y-2 sm:col-span-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">Company Name</label>
                          <input type="text" className="w-full bg-light-bg border border-transparent rounded-xl p-4 focus:bg-white focus:border-primary-blue outline-none transition-all" placeholder="HealthCare Plus" />
                       </div>
                       <div className="space-y-2 sm:col-span-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">How can we help?</label>
                          <select className="w-full bg-light-bg border border-transparent rounded-xl p-4 focus:bg-white focus:border-primary-blue outline-none transition-all appearance-none cursor-pointer">
                             <option>Request a Demo</option>
                             <option>General Inquiry</option>
                             <option>Partnership Request</option>
                             <option>Billing Support</option>
                          </select>
                       </div>
                       <div className="space-y-2 sm:col-span-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">Message</label>
                          <textarea rows={4} className="w-full bg-light-bg border border-transparent rounded-xl p-4 focus:bg-white focus:border-primary-blue outline-none transition-all" placeholder="Tell us more about your agency goals..."></textarea>
                       </div>
                       <div className="sm:col-span-2">
                          <button type="submit" className="btn-primary w-full py-5 text-lg">Send Message</button>
                       </div>
                    </form>
                 </motion.div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}

function ContactDetail({ icon, title, desc, email }: { icon: React.ReactNode, title: string, desc: string, email: string }) {
  return (
    <div className="flex gap-6">
       <div className="w-12 h-12 rounded-2xl bg-primary-blue/5 flex items-center justify-center shrink-0">
          {icon}
       </div>
       <div>
          <h4 className="font-bold text-lg mb-2">{title}</h4>
          <p className="text-sm text-text-secondary mb-3 leading-relaxed">{desc}</p>
          <a href={`mailto:${email}`} className="text-primary-blue font-bold text-sm hover:underline">{email}</a>
       </div>
    </div>
  );
}
