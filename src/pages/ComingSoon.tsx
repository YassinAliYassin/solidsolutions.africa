/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowLeft, Globe, Mail } from "lucide-react";
import { useState, useEffect, MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function ComingSoon() {
  useDocumentTitle("Coming Soon", {
    description: "Some Solid Solutions channels are not live yet. Email info@solidsolutions.africa in the meantime.",
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  const handleBack = (e: MouseEvent) => {
    e.preventDefault();
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-bg-main text-charcoal font-sans selection:bg-charcoal/10 flex flex-col">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-bg-main/80 backdrop-blur-lg border-b border-black/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="/" onClick={handleBack} className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-charcoal rounded flex items-center justify-center transition-transform group-hover:scale-110">
              <ArrowLeft className="text-white" size={16} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-black tracking-tight text-charcoal uppercase">SOLID</span>
              <span className="text-[8px] font-black tracking-[0.3em] text-slate-400 -mt-0.5 ml-0.5">SOLUTIONS</span>
            </div>
          </a>
        </div>
      </nav>

      <div className="flex-grow flex items-center justify-center px-6 pt-20">
        <div className="max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-black/5 border border-black/10 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-sm"
          >
            <Globe className="text-charcoal animate-pulse" size={40} />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black tracking-tight mb-8 uppercase text-charcoal"
          >
            Coming <span className="text-slate-400">Soon</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 mb-12 leading-relaxed font-medium"
          >
            We're currently building our digital presence across various platforms. Our official social channels and specialized portals will be launching shortly.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 text-slate-400"
          >
            <div className="flex flex-col items-center gap-2 group cursor-default">
              <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor" className="group-hover:text-charcoal transition-colors" aria-label="Twitter">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
              </svg>
              <span className="text-[10px] uppercase tracking-widest font-black">Twitter</span>
            </div>
            <div className="flex flex-col items-center gap-2 group cursor-default">
              <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor" className="group-hover:text-charcoal transition-colors" aria-label="LinkedIn">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0Z" />
              </svg>
              <span className="text-[10px] uppercase tracking-widest font-black">LinkedIn</span>
            </div>
            <div className="flex flex-col items-center gap-2 group cursor-default">
              <Mail size={24} className="group-hover:text-charcoal transition-colors" />
              <span className="text-[10px] uppercase tracking-widest font-black">Email</span>
            </div>
          </motion.div>
        </div>
      </div>

      <footer className="py-12 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <a href="/" onClick={handleBack} className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-charcoal transition-colors">Return to Homepage</a>
        </div>
      </footer>
    </div>
  );
}
