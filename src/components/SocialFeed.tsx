"use client";

import React from "react";
import { Plus } from "lucide-react";

const feeds = [
  { id: 1, image: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?q=80&w=1965&auto=format&fit=crop" },
  { id: 2, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" },
  { id: 3, image: "https://images.unsplash.com/photo-1529139513477-3235a8ad97b6?q=80&w=1974&auto=format&fit=crop" },
];

const SocialFeed = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">Join The Look</h2>
          <p className="text-[10px] md:text-[11px] font-medium tracking-[0.2em] text-neutral-500 uppercase mt-2">Tag us @zaneofficial to be featured</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {feeds.map((item) => (
            <div key={item.id} className="relative group overflow-hidden">
              <img 
                src={item.image} 
                alt="Social inspiration" 
                className="w-full aspect-square object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              
              {/* Shoppable Tag 1 */}
              <button className="absolute top-[30%] left-[40%] bg-white/90 p-1.5 rounded-full shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                <Plus size={16} />
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 bg-black text-white text-[8px] py-1 px-3 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Shop The Look
                </div>
              </button>

              {/* Shoppable Tag 2 */}
              <button className="absolute bottom-[20%] right-[30%] bg-white/90 p-1.5 rounded-full shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-300">
                <Plus size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialFeed;
