"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ } from '@/types';
import { cn } from '@/lib/utils';

const faqs: FAQ[] = [
  {
    question: "What is LaunchKit AI?",
    answer: "LaunchKit AI is a high-performance infrastructure layer for deploying production-grade AI applications. We provide ultra-low latency inference, built-in security guardrails, and vector-native storage."
  },
  {
    question: "How do I get started?",
    answer: "You can start building for free today. Simply create an account, choose your plan, and deploy your first model in minutes."
  },
  {
    question: "Is my data secure?",
    answer: "Yes, we prioritize security. All data is encrypted at rest and in transit, and we provide enterprise-grade RBAC and audit logs."
  },
  {
    question: "Can I use my own models?",
    answer: "Absolutely. LaunchKit supports all major model architectures and provides seamless integration with your existing workflows."
  }
];

const FAQItem = ({ question, answer }: FAQ) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-zinc-100 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className={cn("text-lg font-bold transition-colors", isOpen ? "text-indigo-600" : "text-zinc-900 group-hover:text-indigo-600")}>
          {question}
        </span>
        <ChevronDown className={cn("w-5 h-5 text-zinc-400 transition-transform", isOpen && "rotate-180 text-indigo-600")} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-zinc-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQSection = () => {
  return (
    <section className="py-24 bg-zinc-50/50">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 mb-6">
            Frequently Asked <span className="text-indigo-600">Questions</span>
          </h2>
          <p className="text-xl text-zinc-600 leading-relaxed">
            Everything you need to know about LaunchKit AI.
          </p>
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-zinc-100 shadow-xl shadow-zinc-200/20">
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};
