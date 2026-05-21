"use client";

import React from "react";
import { Star, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    id: 1,
    name: "Zahra Ahmed",
    rating: 5,
    text: "The quality of the linen is exceptional. It's so breathable and fits perfectly for the summer heat. Definitely my new favorite brand!",
    product: "Linen Co-ord Set - Cream",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=300&h=300&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Sana Khan",
    rating: 5,
    text: "I was skeptical about ordering online but the delivery was so fast and the packaging felt premium. The silk set is absolutely stunning.",
    product: "Oversized Silk Set - Navy",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=300&h=300&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Mariam J.",
    rating: 4,
    text: "Love the designs! The minimalist aesthetic is exactly what I was looking for. Will be buying more from the Sunset Edit collection.",
    product: "Classic Striped Shirt",
    image: "https://images.unsplash.com/photo-1554412930-c74f637ca93b?q=80&w=300&h=300&auto=format&fit=crop",
  },
];

const ReviewCarousel = () => {
  return (
    <section className="py-24 bg-neutral-50 overflow-hidden">
      <div className="container-custom">
        <h2 className="section-title mb-20">You Make Us Love What We Do!</h2>
        
        <div className="relative">
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
            {reviews.map((review) => (
              <motion.div 
                key={review.id}
                className="min-w-[300px] md:min-w-[400px] bg-white p-8 rounded-xl shadow-sm border border-neutral-100 snap-center"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center space-x-4 mb-6">
                  <img src={review.image} alt={review.product} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <div className="flex text-yellow-400 mb-1">
                      {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest">{review.product}</p>
                  </div>
                </div>
                
                <p className="text-sm italic text-neutral-600 mb-6 leading-relaxed">"{review.text}"</p>
                
                <div className="flex items-center justify-between border-t border-neutral-50 pt-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider">{review.name}</span>
                    <CheckCircle2 size={12} className="text-green-600" />
                    <span className="text-[9px] text-green-600 font-bold uppercase tracking-widest">Verified Buyer</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 bg-white p-3 rounded-full shadow-lg text-black hover:bg-neutral-100 transition-colors hidden md:block">
            <ChevronLeft size={20} />
          </button>
          <button className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 bg-white p-3 rounded-full shadow-lg text-black hover:bg-neutral-100 transition-colors hidden md:block">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReviewCarousel;
