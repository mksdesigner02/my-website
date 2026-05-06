import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, Mail } from 'lucide-react';

export default function Login() {
  return (
    <div className="min-h-screen bg-light-bg flex items-center justify-center p-4">
      <motion.div 
         initial={{ opacity: 0, scale: 0.95 }}
         animate={{ opacity: 1, scale: 1 }}
         className="w-full max-w-md"
      >
         <div className="text-center mb-10">
            <Link to="/" className="inline-flex items-center gap-2 mb-8 group">
               <img src="https://www.cavient.com/logo.png" alt="Cavient" className="h-16 w-auto" referrerPolicy="no-referrer" />
            </Link>
            <h1 className="text-3xl font-extrabold text-dark-navy mb-2">Welcome Back</h1>
            <p className="text-text-secondary text-sm">Please enter your credentials to access the portal.</p>
         </div>

         <div className="bg-white rounded-[2rem] p-10 shadow-premium border border-border">
            <form className="space-y-6">
               <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary block">Email Address</label>
                  <div className="relative">
                     <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                        <Mail size={18} />
                     </div>
                     <input 
                        type="email" 
                        className="w-full bg-light-bg border border-transparent rounded-xl py-4 pl-12 pr-4 focus:bg-white focus:border-primary-blue outline-none transition-all text-sm" 
                        placeholder="name@agency.com"
                     />
                  </div>
               </div>
               <div className="space-y-2">
                  <div className="flex justify-between items-center">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-text-secondary block">Password</label>
                     <a href="#" className="text-[10px] font-bold text-primary-blue uppercase tracking-widest">Forgot?</a>
                  </div>
                  <div className="relative">
                     <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                        <Lock size={18} />
                     </div>
                     <input 
                        type="password" 
                        className="w-full bg-light-bg border border-transparent rounded-xl py-4 pl-12 pr-4 focus:bg-white focus:border-primary-blue outline-none transition-all text-sm" 
                        placeholder="••••••••" 
                     />
                  </div>
               </div>
               <button type="submit" className="btn-primary w-full py-4 text-lg font-bold">Sign In to Dashboard</button>
            </form>

            <div className="mt-8 pt-8 border-t border-border text-center">
               <p className="text-xs text-text-secondary">
                  Having trouble logging in? <a href="#" className="text-primary-blue font-bold">Contact Admin</a>
               </p>
            </div>
         </div>

         <Link to="/" className="flex items-center justify-center gap-2 text-text-secondary text-sm font-bold mt-8 hover:text-primary-blue transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Website
         </Link>
      </motion.div>
    </div>
  );
}
