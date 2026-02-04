"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // simple icons for hamburger

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="backdrop-blur-3xl bg-black/10 border-b border-black/10">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-24 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="text-xl font-bold text-white [font-family:var(--font-lexendDeca)]">
            Sri Venkateshwara Electronics & Services
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6 lg:space-x-8 [font-family:var(--font-lexendDeca)]">
            <a href="#home" className="text-white/80 hover:text-white transition">
              Home
            </a>
            <a href="#about" className="text-white/80 hover:text-white transition">
              About
            </a>
            <a href="#services" className="text-white/80 hover:text-white transition">
              Services
            </a>
            <a href="#contact" className="text-white/80 hover:text-white transition">
              Contact
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden px-6 py-4 flex flex-col space-y-4 bg-black/40 backdrop-blur-xl border-t border-white/10 [font-family:var(--font-lexendDeca)]">
            <a
              href="#home"
              className="text-white/80 hover:text-white transition"
              onClick={() => setIsOpen(false)}
            >
              Home
            </a>
            <a
              href="#about"
              className="text-white/80 hover:text-white transition"
              onClick={() => setIsOpen(false)}
            >
              About
            </a>
            <a
              href="#services"
              className="text-white/80 hover:text-white transition"
              onClick={() => setIsOpen(false)}
            >
              Services
            </a>
            <a
              href="#contact"
              className="text-white/80 hover:text-white transition"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
