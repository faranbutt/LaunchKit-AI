"use client";

import { motion } from 'framer-motion';
import { Rocket, ArrowRight, PlayCircle, Bolt } from 'lucide-react';
import Image from 'next/image';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden bg-white">
      {/* Background Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50/50 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-8"
            >
              <Bolt className="w-4 h-4 text-indigo-600 fill-indigo-600" />
              <span className="text-sm font-bold text-indigo-600 tracking-wide uppercase">v2.0 is now live</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black tracking-tight text-zinc-900 leading-[1.1] mb-8"
            >
              The World's Fastest <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">AI Infrastructure</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-zinc-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-10"
            >
              Deploy production-grade AI applications in minutes, not months. 
              Ultra-low latency, vector-native, and built for global scale.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button className="w-full sm:w-auto bg-indigo-600 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group">
                Start Building Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto bg-white text-zinc-900 font-bold px-8 py-4 rounded-2xl border-2 border-zinc-100 hover:bg-zinc-50 hover:border-zinc-200 transition-all flex items-center justify-center gap-2">
                <PlayCircle className="w-5 h-5 text-indigo-600" />
                Watch Demo
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-12 flex items-center justify-center lg:justify-start gap-8 grayscale opacity-50"
            >
              <Image src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=40&fit=crop&q=80" alt="Logo 1" width={100} height={40} className="h-6 w-auto" />
              <Image src="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=100&h=40&fit=crop&q=80" alt="Logo 2" width={100} height={40} className="h-6 w-auto" />
              <Image src="https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=100&h=40&fit=crop&q=80" alt="Logo 3" width={100} height={40} className="h-6 w-auto" />
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 bg-white p-4 rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-zinc-100">
              <div className="bg-zinc-950 rounded-[2rem] overflow-hidden aspect-[4/3] relative">
                <Image 
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=900&fit=crop&q=80" 
                  alt="Dashboard Preview" 
                  width={1200} 
                  height={900}
                  className="object-cover opacity-80"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                
                {/* Floating UI Elements */}
                <div className="absolute top-8 left-8 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium text-white">System Online</span>
                  </div>
                </div>

                <div className="absolute bottom-8 right-8 bg-indigo-600 p-6 rounded-2xl shadow-xl">
                  <div className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-1">Latency</div>
                  <div className="text-3xl font-black text-white">12ms</div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
