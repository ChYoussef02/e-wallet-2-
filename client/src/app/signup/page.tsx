"use client";

import Image from "next/image";
import logimg from "@/app/assets/loginimg.png";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Link from "next/link";

export default function Signup() {
  const router = useRouter();

  const [fullName, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("+216"); // Start with +216 fixed


  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, phoneNumber, password}),
      });
       console.log("fullname",fullName)
      console.log("Response status:", response.status);

      const data = await response.json();
      console.log("Response data:", data);

      if (response.ok) {
        toast.success("Account created successfully! Redirecting...");
        setTimeout(() => router.push("/login"), 3000);
      } else {
        toast.error(data.message || "Signup failed.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      toast.error("An error occurred. Please try again.");
    }
  };

  // Handle phone number change
  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;

    // Ensure the value starts with +216
    if (inputValue.startsWith("+216")) {
      setPhoneNumber(inputValue);
    } else {
      // Only allow input to start with +216
      setPhoneNumber("+216" + inputValue.slice(4));
    }
  };


  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="flex w-full max-w-4xl bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="hidden md:flex flex-1 bg-blue-50 items-center justify-center p-8">
          <div className="text-center">
            <Image src={logimg} alt="Signup Illustration" width={300} height={300} />
            <h2 className="mt-4 text-lg font-semibold text-gray-700">
              Receive payments from any banking system
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Connect your bank account to receive secure transactions worldwide.
            </p>
          </div>
        </div>

        <div className="flex-1 p-8">
          <h2 className="text-3xl font-semibold text-gray-700">Sign Up</h2>
          <p className="text-gray-500 mt-2">Create your account.</p>

          <form className="mt-6 space-y-4" onSubmit={handleSignup}>
            <div>
              <label className="block text-gray-600 font-medium">Full Name</label>
              <input
                value={fullName}
                onChange={(e) => setFullname(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div>
              <label className="block text-gray-600 font-medium">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your e-mail"
                required
              />
            </div>

            <div>
              <label className="block text-gray-600 font-medium">Phone Number</label>
              <input
                type="text" // Changed from 'string' to 'text' for proper input handling
                value={phoneNumber}
                onChange={handlePhoneNumberChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div>
              <label className="block text-gray-600 font-medium">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your password"
                required
              />
            </div>

            <div>
              <label className="block text-gray-600 font-medium">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Confirm your password"
                required
              />
            </div>

            <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Sign-Up
            </button>
          </form>
          <p className="mt-4 text-center text-gray-600">
          {"if you have  an account click "}
            <Link href="/login" className="text-blue-600 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
