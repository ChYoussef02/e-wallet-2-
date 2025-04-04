"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/app/assets/logo.png"


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <Image src={logo} alt="E-Wallet Logo" width={300} height={40} />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text">
          <Link href="/" className="text-black hover:text-purple-600">Home</Link>
          <Link href="/features" className="text-black hover:text-purple-600">Features</Link>
          <Link href="/wallet" className="text-black hover:text-purple-600">Wallet</Link>
          <Link href="/payment-methods" className="text-black hover:text-purple-600">Payment Methods</Link>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex space-x-4">
          <Link href="/login" className="bg-[#FFD700] hover:bg-gold-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-300">
            Sign In
          </Link>
          <Link href="/signup" className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-300">
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 p-4 space-y-3">
          <Link href="/" className="block text-gray-700">Home</Link>
          <Link href="/features" className="block text-gray-700">Features</Link>
          <Link href="/wallet" className="block text-gray-700">Wallet</Link>
          <Link href="/payment-methods" className="block text-gray-700">Payment Methods</Link>
          <Link href="/login" className="block text-purple-600 border-t pt-2">Login</Link>
          <Link href="/signup" className="block bg-purple-600 text-white py-2 px-4 rounded-md">Sign Up</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
