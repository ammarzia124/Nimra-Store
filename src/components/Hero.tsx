"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative h-[80vh] md:h-[100vh] w-full overflow-hidden pt-[120px]">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-maroon.png" 
          alt="Hero Collection" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-4">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs md:text-sm font-medium tracking-[0.4em] uppercase mb-4"
        >
          Winter 2026
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-8xl font-serif mb-8 tracking-tight"
        >
          The Sunset Edit
        </motion.h1>

        <motion.button 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white text-black px-12 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-500"
        >
          Shop Now
        </motion.button>
      </div>

      {/* Navigation Arrows */}
      <button className="absolute left-8 top-1/2 -translate-y-1/2 z-20 text-white/50 hover:text-white transition-colors">
        <ChevronLeft size={40} strokeWidth={1} />
      </button>
      <button className="absolute right-8 top-1/2 -translate-y-1/2 z-20 text-white/50 hover:text-white transition-colors">
        <ChevronRight size={40} strokeWidth={1} />
      </button>

      {/* Dots/Pagination */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {[1, 2, 3].map((_, i) => (
          <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-white w-8' : 'bg-white/40'} transition-all duration-300`} />
        ))}
      </div>
    </section>
  );
};

export default Hero;
