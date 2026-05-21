"use client";

import React from "react";
import { motion } from "framer-motion";

const categories = [
  { name: "Co-ord Sets", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" },
  { name: "Bottoms", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1974&auto=format&fit=crop" },
  { name: "Tops", image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=2022&auto=format&fit=crop" },
  { name: "Dresses", image: "https://images.unsplash.com/photo-1539008835279-43467450821c?q=80&w=1974&auto=format&fit=crop" },
];

const CategoryGrid = () => {
  return (
    <section className="py-20 bg-neutral-50">
      <div className="container-custom">
        <h2 className="section-title mb-16">Shop By Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <motion.div 
              key={cat.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative group cursor-pointer overflow-hidden aspect-[4/5]"
            >
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute bottom-6 left-0 w-full text-center">
                <span className="text-white text-xs font-bold uppercase tracking-[0.3em] inline-block pb-1 border-b border-transparent group-hover:border-white transition-all duration-300">
                  {cat.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="flex justify-center mt-12">
          <button className="btn-outline">View All Categories</button>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
