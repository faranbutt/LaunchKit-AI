"use client";

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import Image from 'next/image';
import { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    quote: "LaunchKit AI has completely transformed our development lifecycle. We went from prototype to production in under a week.",
    author: "Sarah Chen",
    role: "CTO at TechFlow",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80"
  },
  {
    quote: "The latency we get with LaunchKit is unmatched. Our users are seeing real-time responses that were previously impossible.",
    author: "James Wilson",
    role: "Lead Engineer at ScaleAI",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80"
  },
  {
    quote: "The security guardrails are a game-changer. We can deploy with confidence knowing our models are protected.",
    author: "Elena Rodriguez",
    role: "Head of AI at SecureNet",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80"
  }
];

const TestimonialCard = ({ quote, author, role, image }: Testimonial) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="p-8 rounded-[2rem] bg-white border border-zinc-100 hover:shadow-2xl hover:shadow-indigo-50 transition-all"
  >
    <Quote className="w-10 h-10 text-indigo-100 mb-6" />
    <p className="text-xl text-zinc-900 font-medium leading-relaxed mb-8 italic">"{quote}"</p>
    <div className="flex items-center gap-4">
      <Image src={image} alt={author} width={100} height={100} className="w-12 h-12 rounded-full object-cover" />
      <div>
        <div className="font-bold text-zinc-900">{author}</div>
        <div className="text-sm text-zinc-500">{role}</div>
      </div>
    </div>
  </motion.div>
);

export const Testimonials = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 mb-6">
            Trusted by <span className="text-indigo-600">Visionary</span> Teams
          </h2>
          <p className="text-xl text-zinc-600 leading-relaxed">
            Join thousands of developers who are building the future of AI on LaunchKit.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};
