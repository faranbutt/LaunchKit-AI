"use client";

import { motion } from 'framer-motion';
import { Rocket, ArrowRight } from 'lucide-react';

export const CTA = () => {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-indigo-600 rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden shadow-2xl shadow-indigo-200">
          {/* Decorative Background Elements */}
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-white/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-400/20 rounded-full blur-[120px] animate-pulse delay-700" />

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto relative z-10"
          >
            <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 backdrop-blur-md border border-white/20">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-8 leading-[1.1]">
              Ready to <span className="text-indigo-200 underline decoration-indigo-300 underline-offset-8">Launch</span> your next AI application?
            </h2>
            <p className="text-xl text-indigo-100 leading-relaxed mb-12">
              Join thousands of developers and start building on the world's fastest AI infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-white text-indigo-600 font-bold px-10 py-5 rounded-2xl shadow-xl hover:bg-indigo-50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group">
                Start Building Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto bg-indigo-700/50 text-white font-bold px-10 py-5 rounded-2xl border border-white/10 hover:bg-indigo-700 transition-all">
                Talk to an Expert
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
