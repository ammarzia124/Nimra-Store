"use client";

import React from "react";
import { Truck, Clock, RefreshCcw } from "lucide-react";

const USPBar = () => {
  return (
    <section className="bg-black text-white py-12">
      <div className="container-custom grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center text-center space-y-3 group cursor-default">
          <Truck size={32} strokeWidth={1} className="group-hover:scale-110 transition-transform duration-300" />
          <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Free Shipping Above Rs. 2500</h3>
        </div>
        
        <div className="flex flex-col items-center text-center space-y-3 group cursor-default">
          <Clock size={32} strokeWidth={1} className="group-hover:scale-110 transition-transform duration-300" />
          <h3 className="text-xs font-bold uppercase tracking-[0.2em]">Delivery in 3-5 Working Days</h3>
        </div>
        
        <div className="flex flex-col items-center text-center space-y-3 group cursor-default">
          <RefreshCcw size={32} strokeWidth={1} className="group-hover:scale-110 transition-transform duration-300" />
          <h3 className="text-xs font-bold uppercase tracking-[0.2em]">14 Days Easy Return & Exchange</h3>
        </div>
      </div>
    </section>
  );
};

export default USPBar;
