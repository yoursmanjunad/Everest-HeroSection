"use client";
import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="backdrop-blur-3xl bg-black/10 border-b border-black/10">
        {/* Full width container with edge-to-edge positioning */}
        <div className="w-full px-2 md:px-8 lg:px-24 py-4 flex items-center justify-between">
          {/* Logo aligned to the very start */}
          <div className="text-2xl font-bold text-white [font-family:var(--font-lexendDeca)]">
            Everest
          </div>
          
          {/* Nav links pushed to the very end */}
          <div className="flex space-x-6 md:space-x-8 [font-family:var(--font-lexendDeca)]">
            <a href="#" className="text-white/80 hover:text-white transition">
              Home
            </a>
            <a href="#" className="text-white/80 hover:text-white transition">
              Features
            </a>
            <a href="#" className="text-white/80 hover:text-white transition">
              Pricing
            </a>
            <a href="#" className="text-white/80 hover:text-white transition">
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;