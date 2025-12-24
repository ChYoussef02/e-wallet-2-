"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/app/assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (id: string) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-blue/80 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <button onClick={() => scrollTo("home")}>
          <Image src={logo} alt="E-Wallet Logo" width={220} height={100} />
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-black font-semibold text-lg tracking-wide">
  <button onClick={() => scrollTo("home")} className="hover:text-sky-400 transition duration-200">
    Home
  </button>
  <button onClick={() => scrollTo("features")} className="hover:text-sky-400 transition duration-200">
    Features
  </button>
  <button onClick={() => scrollTo("download")} className="hover:text-sky-400 transition duration-200">
    Download
  </button>
  <button onClick={() => scrollTo("faq")} className="hover:text-sky-400 transition duration-200">
    FAQ
  </button>
</div>


        {/* Auth Buttons */}
        <div className="hidden md:flex space-x-4">
        <Link href="/login" className="bg-gradient-to-r from-purple-500 to-pink-500
 text-white font-semibold py-2 px-6 rounded-xl shadow-md">
  Sign In
</Link>
<Link href="/signup" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-2 px-6 rounded-xl shadow-md">
  Sign Up
</Link>

        </div>

        {/* Mobile Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 p-4 space-y-3">
          <button onClick={() => scrollTo("home")} className="block w-full text-left text-gray-700">Home</button>
          <button onClick={() => scrollTo("how-it-works")} className="block w-full text-left text-gray-700">How It Works</button>
          <button onClick={() => scrollTo("features")} className="block w-full text-left text-gray-700">Features</button>
          <button onClick={() => scrollTo("contact")} className="block w-full text-left text-gray-700">Contact</button>
          <Link href="/login" className="block text-purple-600 font-semibold border-t pt-3">Sign In</Link>
          <Link href="/signup" className="block bg-purple-600 text-white text-center py-2 px-4 rounded-md">Sign Up</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
