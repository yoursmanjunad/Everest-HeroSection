"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section id="home" className="relative w-full h-screen overflow-hidden bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="relative z-10 flex flex-col justify-center h-full text-white px-6 md:px-24 max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-4">
            Expert TV Repair Services
          </h1>
          <p className="mt-6 text-base md:text-lg lg:text-xl text-gray-200 max-w-3xl">
            Specializing in LED and LCD TV repairs with advanced bonding machines. Trusted local technician with 45+ years of experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button
              variant="default"
              className="px-8 py-5 text-lg md:text-xl text-white bg-blue-500 hover:bg-blue-700 transition"
              onClick={() => window.location.href = 'tel:9030926564'}
            >
              Call Now: 9030926564
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 md:px-24 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">About Us</h2>
          <p className="text-lg text-gray-600 mb-6">
            Sri Venkateshwara Electronics & Services is your trusted local TV repair center, specializing in LED and LCD TV repairs.
            With over 45 years of experience, proprietor Harinath Irukulla has been serving the community with reliable and expert services.
          </p>
          <p className="text-lg text-gray-600">
            We use advanced bonding machines and repair TVs of all major brands, ensuring your television is back to working condition quickly and affordably.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-6 md:px-24 bg-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Panel Replacement</h3>
              <p className="text-gray-600">Expert replacement of LED and LCD panels using advanced techniques.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">TV PCB/Electronic Board Repair</h3>
              <p className="text-gray-600">Repair and replacement of circuit boards and electronic components.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">KOF Burn Repair</h3>
              <p className="text-gray-600">Specialized repair for burn-in issues on TV screens.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Water-Damaged TV Repair</h3>
              <p className="text-gray-600">Restoration of TVs damaged by water or moisture.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Screen Burn Issues</h3>
              <p className="text-gray-600">Fixing screen burn and image retention problems.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">General TV Servicing</h3>
              <p className="text-gray-600">Comprehensive servicing for all TV brands and models.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 md:px-24 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">Contact Us</h2>
          <div className="mb-8">
            <Button
              variant="default"
              className="px-8 py-5 text-lg md:text-xl text-white bg-blue-500 hover:bg-blue-700 transition"
              onClick={() => window.location.href = 'tel:9030926564'}
            >
              Call Now: 9030926564
            </Button>
          </div>
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Our Location</h3>
            <p className="text-gray-600">Visit us at our location. <a href="https://maps.app.goo.gl/uZfw5ud1VJ8Ek3pG9" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">View on Google Maps</a></p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Business Hours</h3>
            <p className="text-gray-600">Monday - Saturday: 9:00 AM - 6:00 PM</p>
            <p className="text-gray-600">Sunday: Closed</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-6 md:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Sri Venkateshwara Electronics & Services</h3>
              <p className="text-gray-300">Expert TV repair services with 45+ years of experience.</p>
              <p className="text-gray-300 mt-2">Proprietor: Harinath Irukulla</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-300 hover:text-white">Home</a></li>
                <li><a href="#about" className="text-gray-300 hover:text-white">About</a></li>
                <li><a href="#services" className="text-gray-300 hover:text-white">Services</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-300">
            <p>&copy; 2024 Sri Venkateshwara Electronics & Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
