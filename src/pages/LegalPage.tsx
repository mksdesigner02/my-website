import { motion } from 'motion/react';

export default function LegalPage({ title }: { title: string }) {
  return (
    <div className="bg-white pb-24">
      <section className="pt-20 pb-16 bg-light-bg/50 border-b border-border mb-16">
        <div className="section-container">
           <h1 className="text-4xl lg:text-5xl font-extrabold text-dark-navy tracking-tight">{title}</h1>
           <p className="text-text-secondary mt-4">Last Updated: May 2026</p>
        </div>
      </section>

      <section className="section-container">
         <div className="max-w-3xl prose prose-slate">
            <h2 className="text-2xl font-bold mb-6">1. Introduction</h2>
            <p className="text-text-secondary leading-relaxed mb-8">
               Welcome to Cavient Health. We are committed to protecting your privacy and ensuring the security of your data. This document outlines our practices regarding data collection, usage, and protection across our global SaaS platform.
            </p>
            <h2 className="text-2xl font-bold mb-6">2. Data Sovereignty</h2>
            <p className="text-text-secondary leading-relaxed mb-8">
               As a global platform, we adhere to the data residency requirements of each country we operate in. We use regional data centers to ensure patient information remains within national borders as required by law.
            </p>
            <h2 className="text-2xl font-bold mb-6">3. Use of Information</h2>
            <p className="text-text-secondary leading-relaxed mb-8">
               We use the information provided to operate, maintain, and provide the features and functionality of the platform. We do not sell personally identifiable information to third parties.
            </p>
            <h2 className="text-2xl font-bold mb-6">4. Global Compliance</h2>
            <p className="text-text-secondary leading-relaxed mb-8">
               Our platform is built to comply with HIPAA (USA), GDPR (EU), and other regional healthcare privacy standards. Regular audits are conducted to ensure ongoing adherence to these standards.
            </p>
         </div>
      </section>
    </div>
  );
}
