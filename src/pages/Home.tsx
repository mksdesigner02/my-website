import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck, BarChart3, Users2, Activity, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="overflow-hidden font-sans">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 lg:pt-32 bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-7xl font-extrabold text-[#0F172A] leading-[1.05] mb-8 tracking-tighter">
                The Global Platform for <span className="text-[#2B8CFF]">Home Healthcare Management</span>
              </h1>
              <p className="text-lg text-[#64748B] mb-10 max-w-xl leading-relaxed font-medium">
                Cavient empowers home healthcare providers to manage operations, ensure compliance, and deliver exceptional patient care—anywhere in the world.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
                <Link to="/book-demo" className="w-full sm:w-auto px-8 py-4 bg-[#2B8CFF] text-white font-bold rounded-xl hover:bg-blue-600 transition-all flex items-center justify-center gap-2 group">
                  Book a Demo 
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/product" className="w-full sm:w-auto px-8 py-4 bg-white border border-[#E2E8F0] text-[#0F172A] font-bold rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                  Explore the Platform
                  <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                    <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-[#0F172A] border-b-[4px] border-b-transparent ml-0.5"></div>
                  </div>
                </Link>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#64748B] uppercase tracking-wider">
                <ShieldCheck size={16} className="text-[#2B8CFF]" />
                Built for Security. Designed for Care.
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="relative"
            >
                  {/* Dashboard Frame */}
              <div className="relative rounded-[2rem] lg:rounded-[2.5rem] border-[8px] lg:border-[12px] border-[#04101F] shadow-2xl overflow-hidden bg-white aspect-[4/5] lg:aspect-auto ring-1 ring-gray-200">
                <div className="h-full flex flex-col bg-[#F8FAFC]">
                   {/* Top Bar */}
                   <div className="border-b border-gray-200 p-3 lg:p-4 flex items-center justify-between bg-white">
                      <img src="https://www.cavient.com/logo.png" alt="Cavient" className="h-8 lg:h-10 w-auto" referrerPolicy="no-referrer" />
                      <div className="flex gap-2 lg:gap-4">
                        <div className="w-5 h-5 rounded-md bg-gray-100"></div>
                        <div className="w-5 h-5 rounded-md bg-gray-100"></div>
                        <div className="w-5 h-5 rounded-md bg-gray-100"></div>
                      </div>
                   </div>
                   <div className="flex-grow flex">
                      {/* Sidebar */}
                      <div className="w-16 lg:w-48 bg-[#04101F] p-3 lg:p-4 flex flex-col gap-4 shrink-0">
                        <div className="h-8 lg:h-10 bg-[#2B8CFF] rounded-lg mb-2 lg:mb-4 flex items-center px-2 lg:px-4 gap-3">
                           <div className="w-4 h-4 bg-white/20 rounded"></div>
                           <div className="hidden lg:block h-2 w-16 bg-white/20 rounded"></div>
                        </div>
                        {[1,2,3,4,5,6].map(i => (
                          <div key={i} className="h-8 lg:h-10 px-2 lg:px-4 flex items-center gap-3 opacity-60">
                             <div className="w-4 h-4 bg-white/10 rounded"></div>
                             <div className="hidden lg:block h-2 w-20 bg-white/10 rounded"></div>
                          </div>
                        ))}
                      </div>
                      {/* Content Area */}
                      <div className="flex-grow p-4 lg:p-10 overflow-hidden">
                        <div className="flex justify-between items-center mb-6 lg:mb-10">
                          <h3 className="text-lg lg:text-2xl font-bold text-[#0F172A]">Dashboard</h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-6 mb-6 lg:mb-10">
                           {[
                             { label: 'Total Patients', val: '1,248', color: 'text-green-500' },
                             { label: 'Active Caregivers', val: '320', color: 'text-green-500' },
                             { label: 'Visits Completed', val: '2,854', color: 'text-green-500' }
                           ].map((s, i) => (
                             <div key={i} className="bg-white p-3 lg:p-5 rounded-xl lg:rounded-2xl shadow-sm border border-gray-100">
                                <p className="text-[8px] lg:text-[10px] font-bold text-gray-400 uppercase tracking-tight mb-1">{s.label}</p>
                                <p className="text-lg lg:text-xl font-bold text-[#0F172A]">{s.val}</p>
                                <div className={`${s.color} text-[8px] lg:text-[10px] font-bold mt-1 flex items-center gap-1`}>
                                  <div className="w-1 h-1 rounded-full bg-current animate-pulse"></div>
                                  +12.3%
                                </div>
                             </div>
                           ))}
                        </div>
                        <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
                           <div className="bg-white p-4 lg:p-6 rounded-xl lg:rounded-2xl shadow-sm border border-gray-100 h-48 lg:h-64">
                              <p className="font-bold text-xs lg:text-sm text-[#0F172A] mb-4">Care Visits Overview</p>
                              <div className="h-24 lg:h-32 flex items-end gap-1">
                                {[30, 50, 35, 70, 45, 80, 60, 75].map((h, i) => (
                                  <div key={i} className="flex-grow bg-[#2B8CFF]/10 rounded-t h-full relative overflow-hidden">
                                     <div className="absolute bottom-0 w-full bg-[#2B8CFF]" style={{ height: `${h}%` }}></div>
                                  </div>
                                ))}
                              </div>
                           </div>
                           <div className="bg-white p-4 lg:p-6 rounded-xl lg:rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
                              <p className="font-bold text-xs lg:text-sm text-[#0F172A] mb-3 lg:mb-6">Compliance Status</p>
                              <div className="w-20 h-20 lg:w-32 lg:h-32 rounded-full border-[8px] lg:border-[12px] border-[#2B8CFF] border-r-transparent flex items-center justify-center relative">
                                 <span className="text-lg lg:text-2xl font-black text-[#0F172A]">98%</span>
                                 <p className="absolute -bottom-4 text-[8px] lg:text-[10px] font-bold text-green-600">Compliant</p>
                              </div>
                           </div>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
              {/* Dots Decoration */}
              <div className="absolute -bottom-10 -left-10 grid grid-cols-4 gap-4 opacity-30 hidden lg:grid">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-[#2B8CFF]"></div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Highlight Bar */}
      <section className="bg-[#04101F] py-8 border-y border-white/5">
        <div className="section-container">
          <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-8">
            Trusted by home healthcare organizations worldwide
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <ShieldCheck size={20} />, title: 'Secure & Compliant', desc: 'Built to global standards' },
              { icon: <Zap size={20} />, title: 'Scalable', desc: 'Grow without limits' },
              { icon: <Globe2 size={20} />, title: 'Global Ready', desc: 'Works in any country' },
              { icon: <Users2 size={20} />, title: 'Reliable Support', desc: 'Here when you need us' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#2B8CFF] group-hover:bg-[#2B8CFF]/20 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{item.title}</h4>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Everything You Need Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="section-container text-center max-w-4xl mx-auto">
          <p className="text-[#2B8CFF] text-xs font-black uppercase tracking-[0.2em] mb-4">The Cavient Platform</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#04101F] mb-6 tracking-tight">Everything You Need. All in One Place.</h2>
          <p className="text-lg text-[#64748B] mb-20 leading-relaxed font-medium">
            Cavient unifies clinical, operational, and compliance workflows so you can focus on what matters most—care.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            <FeatureItem 
              icon={<Users2 size={24} />} 
              title="Electronic Health Records" 
              desc="Secure, comprehensive patient records accessible anytime, anywhere." 
            />
            <FeatureItem 
              icon={<ShieldCheck size={24} />} 
              title="Compliance & Licensing" 
              desc="Track certifications, licenses, and regulatory requirements with ease." 
            />
            <FeatureItem 
              icon={<Activity size={24} />} 
              title="Workforce Management" 
              desc="Schedule smarter, manage qualifications, and empower your care teams." 
            />
            <FeatureItem 
              icon={<ShieldCheck size={24} />} 
              title="Incident & Risk Management" 
              desc="Report, track, and resolve incidents with complete visibility." 
            />
            <FeatureItem 
              icon={<BarChart3 size={24} />} 
              title="Billing & Revenue Cycle" 
              desc="Streamline billing, manage claims, and get paid faster." 
            />
            <FeatureItem 
              icon={<BarChart3 size={24} />} 
              title="Analytics & Reporting" 
              desc="Make data-driven decisions with real-time insights and custom reports." 
            />
          </div>
        </div>
      </section>

      {/* Global Section */}
      <section className="py-32 bg-[#04101F] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] [background-size:60px_60px]"></div>
        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p className="text-[#2B8CFF] text-xs font-black uppercase tracking-[0.2em] mb-6">Built for the world</p>
              <h2 className="text-5xl lg:text-6xl font-extrabold text-white mb-10 tracking-tight leading-tight">
                One Platform.<br />Any Country.
              </h2>
              <p className="text-lg text-gray-400 mb-12 leading-relaxed font-medium max-w-xl">
                Cavient is designed to adapt to local regulations, languages, and operational needs—so you can deliver care anywhere.
              </p>
              <div className="grid gap-6">
                {[
                  'Multi-country compliance support',
                  'Multi-language interface',
                  'Multi-currency capabilities',
                  'Configurable workflows by region',
                  'Multi-entity and multi-location support'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4 text-white text-sm font-bold">
                    <div className="w-5 h-5 rounded-full bg-[#2B8CFF] flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-500/20">
                      <CheckCircle2 size={12} />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative group">
               {/* World Map Mockup */}
               <div className="relative p-10 bg-white/5 rounded-[3rem] border border-white/10 backdrop-blur-sm shadow-premium overflow-hidden">
                  <div className="aspect-[1.5/1] relative opacity-40">
                    <svg viewBox="0 0 1000 600" fill="white" className="w-full h-full">
                       <path d="M200 100 Q400 50 600 100 T900 200 M100 400 Q400 350 700 400 T950 500" stroke="white" strokeWidth="2" fill="none" opacity="0.3" />
                       <circle cx="200" cy="150" r="10" fill="white" />
                       <circle cx="500" cy="200" r="10" fill="white" />
                       <circle cx="800" cy="150" r="10" fill="white" />
                       <circle cx="300" cy="400" r="10" fill="white" />
                       <circle cx="600" cy="450" r="10" fill="white" />
                    </svg>
                  </div>
                  {/* Ping effect for hotspots */}
                  <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-[#2B8CFF] rounded-full">
                    <div className="absolute inset-0 animate-ping bg-[#2B8CFF] rounded-full opacity-75"></div>
                  </div>
                  <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-[#2B8CFF] rounded-full">
                     <div className="absolute inset-0 animate-ping bg-[#2B8CFF] rounded-full opacity-75 delay-700"></div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-[#F8FAFC] border-b border-gray-200">
        <div className="section-container">
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
              {[
                { icon: <Users2 size={28} />, val: '10,000+', label: 'Caregivers Empowered' },
                { icon: <ShieldCheck size={28} />, val: '500+', label: 'Organizations Trust Cavient' },
                { icon: <Globe2 size={28} />, val: '25+', label: 'Countries Supported' },
                { icon: <ShieldCheck size={28} />, val: '99.9%', label: 'Platform Uptime' }
              ].map((s, i) => (
                <div key={i} className="flex flex-col items-center">
                   <div className="text-[#2B8CFF] mb-6">{s.icon}</div>
                   <p className="text-4xl font-extrabold text-[#04101F] mb-2 tracking-tight">{s.val}</p>
                   <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{s.label}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-white">
        <div className="section-container">
          <div className="bg-[#2B8CFF] rounded-[3rem] p-12 lg:p-24 text-center text-white shadow-2xl shadow-blue-500/20 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-dark-navy/10 rounded-full blur-3xl"></div>
            <h2 className="text-4xl lg:text-6xl font-extrabold mb-8 tracking-tighter leading-[1.1] relative z-10">
              Ready to Transform Your<br className="hidden lg:block" /> Healthcare Operations?
            </h2>
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed font-medium relative z-10">
              Join thousands of providers who trust Cavient to simplify operations, ensure compliance, and elevate care.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <Link to="/book-demo" className="w-full sm:w-auto px-10 py-5 bg-[#04101F] text-white font-bold rounded-2xl hover:bg-black transition-all flex items-center justify-center gap-2 group">
                 Book a Demo
                 <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="w-full sm:w-auto px-10 py-5 bg-white text-[#2B8CFF] font-bold rounded-2xl hover:bg-gray-50 transition-all">Talk to an Expert</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-8 rounded-3xl bg-white border border-gray-100 hover:shadow-premium transition-all group flex flex-col items-start h-full">
      <div className="mb-8 w-14 h-14 rounded-2xl bg-[#2B8CFF] flex items-center justify-center text-white shadow-lg shadow-blue-500/10 transition-transform group-hover:scale-110">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-[#04101F] mb-4 tracking-tight leading-snug">{title}</h3>
      <p className="text-[#64748B] text-sm font-medium leading-relaxed mb-8 flex-grow">
        {desc}
      </p>
      <Link to="/product" className="text-[#2B8CFF] text-sm font-bold flex items-center gap-2 group/link">
        Learn more 
        <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
