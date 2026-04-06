"use client";

import { Rocket, Twitter, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="py-24 bg-zinc-50 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-8">
              <div className="bg-indigo-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-zinc-900">LaunchKit AI</span>
            </Link>
            <p className="text-zinc-500 leading-relaxed max-w-sm mb-8">
              The world's fastest infrastructure for deploying production-grade AI applications. 
              Built for developers, by developers.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-indigo-600 hover:border-indigo-100 hover:shadow-lg transition-all">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-indigo-600 hover:border-indigo-100 hover:shadow-lg transition-all">
                <Github className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-indigo-600 hover:border-indigo-100 hover:shadow-lg transition-all">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-zinc-900 mb-6">Product</h4>
            <ul className="space-y-4">
              {['Features', 'Pricing', 'Showcase', 'Security'].map((item, i) => (
                <li key={i}><Link href="#" className="text-zinc-500 hover:text-indigo-600 transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-zinc-900 mb-6">Company</h4>
            <ul className="space-y-4">
              {['About', 'Blog', 'Careers', 'Contact'].map((item, i) => (
                <li key={i}><Link href="#" className="text-zinc-500 hover:text-indigo-600 transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-zinc-900 mb-6">Legal</h4>
            <ul className="space-y-4">
              {['Privacy', 'Terms', 'Cookie Policy', 'SLA'].map((item, i) => (
                <li key={i}><Link href="#" className="text-zinc-500 hover:text-indigo-600 transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-zinc-900 mb-6">Support</h4>
            <ul className="space-y-4">
              {['Documentation', 'API Reference', 'Status', 'Help Center'].map((item, i) => (
                <li key={i}><Link href="#" className="text-zinc-500 hover:text-indigo-600 transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-zinc-400">© 2026 LaunchKit AI. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-zinc-400 hover:text-indigo-600 transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-sm text-zinc-400 hover:text-indigo-600 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
