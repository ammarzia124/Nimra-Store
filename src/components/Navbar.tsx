"use client";

import React, { useState, useEffect } from "react";
import { Search, User, Heart, ShoppingBag, Phone } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm border-b border-neutral-100`}>
      {/* Upper Nav */}
      <div className="container-custom py-4 flex justify-between items-center">
        {/* Left: Socials */}
        <div className="hidden md:flex items-center space-x-4">
          <Link href="#" className="hover:opacity-70 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </Link>
          <Link href="#" className="hover:opacity-70 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </Link>
          <Link href="#" className="hover:opacity-70 transition-opacity"><Phone size={16} strokeWidth={1.5} /></Link>
        </div>

        {/* Center: Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Link href="/" className="text-4xl font-serif font-black tracking-tighter italic">
            zane
          </Link>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center space-x-5">
          <button className="hover:opacity-70 transition-opacity"><Search size={20} strokeWidth={1.5} /></button>
          <button className="hidden md:block hover:opacity-70 transition-opacity"><User size={20} strokeWidth={1.5} /></button>
          <button className="hidden md:block hover:opacity-70 transition-opacity relative">
            <Heart size={20} strokeWidth={1.5} />
            <span className="absolute -top-2 -right-2 bg-black text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
          <button className="hover:opacity-70 transition-opacity relative">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-2 -right-2 bg-black text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="container-custom pb-4 hidden md:flex justify-center">
        <ul className="flex space-x-8">
          <li><Link href="#" className="nav-link">The Sunset Edit</Link></li>
          <li><Link href="#" className="nav-link">New Arrival</Link></li>
          <li><Link href="#" className="nav-link">Basics</Link></li>
          <li><Link href="#" className="nav-link">Bestsellers</Link></li>
          <li><Link href="#" className="nav-link">Shop All</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
