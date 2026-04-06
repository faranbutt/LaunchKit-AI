"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PricingTier } from '@/types';
import { cn } from '@/lib/utils';

const PricingCard = ({ tier, price, features, highlighted }: PricingTier & { isYearly: boolean }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={cn(
      "p-8 rounded-[2.5rem] border transition-all",
      highlighted 
        ? "bg-zinc-900 border-zinc-800 shadow-2xl shadow-indigo-100 scale-105 z-10" 
        : "bg-white border-zinc-100 hover:border-zinc-200"
    )}
  >
    <h3 className={cn("text-xl font-bold mb-2", highlighted ? "text-white" : "text-zinc-900")}>{tier}</h3>
    <div className="flex items-baseline gap-1 mb-8">
      <span className={cn("text-4xl font-black", highlighted ? "text-white" : "text-zinc-900")}>
        {price === "Custom" ? "" : "$"}
        {price}
      </span>
      {price !== "Custom" && <span className={cn("text-sm font-medium", highlighted ? "text-zinc-400" : "text-zinc-500")}>/mo</span>}
    </div>
    <ul className="space-y-4 mb-10">
      {features.map((feature, i) => (
        <li key={i} className="flex items-center gap-3">
          <CheckCircle2 className={cn("w-5 h-5", highlighted ? "text-indigo-400" : "text-indigo-600")} />
          <span className={cn("text-sm font-medium", highlighted ? "text-zinc-300" : "text-zinc-600")}>{feature}</span>
        </li>
      ))}
    </ul>
    <button className={cn(
      "w-full py-4 rounded-2xl font-bold transition-all",
      highlighted 
        ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-900/20" 
        : "bg-zinc-100 text-zinc-900 hover:bg-zinc-200"
    )}>
      {tier === "Enterprise" ? "Contact Sales" : "Get Started"}
    </button>
  </motion.div>
);

export const Pricing = ({ pricingData }: { pricingData: PricingTier[] }) => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-zinc-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 mb-6">
            Simple, <span className="text-indigo-600">Transparent</span> Pricing
          </h2>
          <p className="text-xl text-zinc-600 mb-10">
            Choose the plan that fits your scale. No hidden fees, no complex contracts.
          </p>

          <div className="inline-flex items-center p-1.5 bg-zinc-200/50 rounded-2xl mb-12">
            <button 
              onClick={() => setIsYearly(false)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
                !isYearly ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
              )}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsYearly(true)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                isYearly ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
              )}
            >
              Yearly
              <span className="text-[10px] bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-md uppercase tracking-widest">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingData.map((tier, index) => (
            <PricingCard 
              key={index} 
              {...tier} 
              price={isYearly && tier.price !== "Custom" ? (parseInt(tier.price) * 0.8).toString() : tier.price}
              isYearly={isYearly} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};
