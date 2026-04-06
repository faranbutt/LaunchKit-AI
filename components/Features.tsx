"use client";

import { motion } from 'framer-motion';
import { Bolt, ShieldCheck, Layers } from 'lucide-react';
import { Feature } from '@/types';

const features: Feature[] = [
  {
    icon: Bolt,
    title: "Ultra-Low Latency",
    description: "Our edge-native infrastructure ensures sub-20ms inference times, providing a real-time experience for your users.",
    delay: 0.1
  },
  {
    icon: ShieldCheck,
    title: "Neural Guardrails",
    description: "Built-in safety layers and content filtering that protect your application from adversarial attacks and hallucinations.",
    delay: 0.2
  },
  {
    icon: Layers,
    title: "Vector Native",
    description: "Seamless integration with major vector databases for RAG workflows that scale to billions of embeddings.",
    delay: 0.3
  }
];

const FeatureCard = ({ icon: Icon, title, description, delay }: Feature) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="group p-8 rounded-[2rem] bg-white border border-zinc-100 hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-50 transition-all"
  >
    <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-600 transition-all">
      <Icon className="w-7 h-7 text-indigo-600 group-hover:text-white transition-colors" />
    </div>
    <h3 className="text-2xl font-bold text-zinc-900 mb-4 tracking-tight">{title}</h3>
    <p className="text-zinc-600 leading-relaxed">{description}</p>
  </motion.div>
);

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-zinc-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 mb-6">
            Engineered for the <span className="text-indigo-600">Next Frontier</span>
          </h2>
          <p className="text-xl text-zinc-600 leading-relaxed">
            We've abstracted the complexity of AI infrastructure so you can focus on building 
            the next generation of intelligent applications.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};
