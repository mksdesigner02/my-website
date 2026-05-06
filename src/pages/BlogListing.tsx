import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const posts = [
  {
    id: 1,
    title: 'How AI is Transforming Home Healthcare in 2026',
    excerpt: 'Explore the latest trends in predictive analytics and automated clinical documentation.',
    author: 'Dr. Sarah Chen',
    date: 'May 12, 2026',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    title: 'Managing Global Compliance Across Borders',
    excerpt: 'A comprehensive guide to GDPR, HIPAA, and localized healthcare regulations.',
    author: 'Mark Sterling',
    date: 'April 28, 2026',
    category: 'Global',
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800'
  }
];

export default function BlogListing() {
  return (
    <div className="bg-white pb-24">
      <section className="pt-20 pb-16 bg-light-bg/50 border-b border-border mb-16">
        <div className="section-container text-center">
           <motion.div {...fadeIn}>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-dark-navy mb-6 tracking-tight">Insights & <span className="text-primary-blue">Resources</span>.</h1>
              <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                Discover the latest healthcare trends, product updates, and clinical best practices.
              </p>
           </motion.div>
        </div>
      </section>

      <section className="section-container">
         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map(post => (
               <motion.article 
                  key={post.id}
                  {...fadeIn}
                  className="bg-white border border-border rounded-[2rem] overflow-hidden group hover:shadow-premium transition-all"
               >
                  <Link to={`/blog/${post.id}`} className="block relative aspect-video overflow-hidden">
                     <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                     <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white border border-border rounded-full text-[10px] font-bold uppercase tracking-widest">{post.category}</span>
                     </div>
                  </Link>
                  <div className="p-8">
                     <div className="flex items-center gap-4 text-xs text-text-secondary mb-4 font-medium">
                        <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                        <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                     </div>
                     <h2 className="text-xl font-bold text-dark-navy mb-4 leading-tight group-hover:text-primary-blue transition-colors">
                        <Link to={`/blog/${post.id}`}>{post.title}</Link>
                     </h2>
                     <p className="text-text-secondary text-sm leading-relaxed mb-6">
                        {post.excerpt}
                     </p>
                     <Link to={`/blog/${post.id}`} className="text-primary-blue font-bold text-sm inline-flex items-center gap-2 group/btn">
                        Read Full Article <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                     </Link>
                  </div>
               </motion.article>
            ))}
         </div>
      </section>
    </div>
  );
}
