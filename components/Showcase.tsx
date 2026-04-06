"use client";

import { motion } from 'framer-motion';
import { Languages, Share2, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export const Showcase = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Showcase 1 */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8">
              <Share2 className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-blue-600 tracking-wide uppercase">Collaborative AI</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 mb-8 leading-[1.1]">
              Built for <span className="text-blue-600">Teams</span> that move fast.
            </h2>
            <p className="text-xl text-zinc-600 leading-relaxed mb-10">
              Share models, collaborate on prompts, and manage API keys across your entire 
              organization with enterprise-grade RBAC and audit logs.
            </p>
            <ul className="space-y-4 mb-10">
              {['Real-time prompt collaboration', 'Shared model versioning', 'Granular access controls'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-zinc-900 font-semibold">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs">✓</div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all">
              Learn about Team features <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-100 border border-zinc-100">
              <Image 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop&q=80" 
                alt="Team Collaboration" 
                width={1200} 
                height={800}
                className="object-cover"
              />
            </div>
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
          </motion.div>
        </div>

        {/* Showcase 2 */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-8">
              <Languages className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-bold text-indigo-600 tracking-wide uppercase">Global Scale</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 mb-8 leading-[1.1]">
              Deploy to the <span className="text-indigo-600">Edge</span> in one click.
            </h2>
            <p className="text-xl text-zinc-600 leading-relaxed mb-10">
              Our global network of AI-optimized nodes ensures your models are always 
              close to your users, reducing latency and improving reliability.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-black text-indigo-600 mb-2">24+</div>
                <div className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Global Regions</div>
              </div>
              <div>
                <div className="text-3xl font-black text-indigo-600 mb-2">99.99%</div>
                <div className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Uptime SLA</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-indigo-100 border border-zinc-100">
              <Image 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=800&fit=crop&q=80" 
                alt="Global Network" 
                width={1200} 
                height={800}
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
