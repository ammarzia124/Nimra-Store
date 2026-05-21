"use client";

import React from "react";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Linen Co-ord Set - Cream",
    price: "Rs. 4,500",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1020&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Classic Striped Shirt - Mint",
    price: "Rs. 3,200",
    image: "https://images.unsplash.com/photo-1554412930-c74f637ca93b?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Oversized Silk Set - Navy",
    price: "Rs. 5,800",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=2073&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Linen Button-down - Sand",
    price: "Rs. 3,500",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1005&auto=format&fit=crop",
  },
];

const ProductGrid = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="flex flex-col items-center mb-12">
          <h2 className="section-title">Ready To Wear</h2>
          <div className="flex space-x-4 mb-8">
            {["All", "Tops", "Bottoms", "Sets"].map((cat, i) => (
              <button 
                key={cat} 
                className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold border transition-all ${i === 0 ? 'bg-black text-white border-black' : 'bg-transparent text-black border-neutral-200 hover:border-black'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12">
          {products.map((product) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: product.id * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-neutral-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] uppercase font-bold tracking-widest py-3 px-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 whitespace-nowrap">
                  Add To Cart
                </button>
              </div>
              <div className="text-center">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.1em] mb-1">{product.name}</h3>
                <p className="text-[11px] text-neutral-500 font-medium">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <button className="btn-primary">Shop All</button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
