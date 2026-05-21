"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#001F3F] text-white pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-black tracking-tighter italic">zane</h2>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-[200px]">
              Elegance in every stitch. Modern silhouettes for the contemporary woman.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-neutral-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </Link>
              <Link href="#" className="hover:text-neutral-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </Link>
              <Link href="#" className="hover:text-neutral-400 transition-colors"><Phone size={18} /></Link>
            </div>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-6">Customer Care</h3>
            <ul className="space-y-4 text-xs text-neutral-400">
              <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Track Your Order</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-6">Policies</h3>
            <ul className="space-y-4 text-xs text-neutral-400">
              <li><Link href="#" className="hover:text-white transition-colors">Return & Exchange</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Size Chart</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-6">Join Our Newsletter</h3>
            <p className="text-xs text-neutral-400 mb-6">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="space-y-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-transparent border-b border-neutral-700 py-2 text-xs focus:outline-none focus:border-white transition-colors"
              />
              <button className="w-full bg-white text-black py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-[10px] text-neutral-500 uppercase tracking-widest">
            © 2026 Zane Clothing. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-[10px] text-neutral-500 uppercase tracking-widest">
            <span>Powered by Next.js</span>
            <span>Secured Checkout</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
