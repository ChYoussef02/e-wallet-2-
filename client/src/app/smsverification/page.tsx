"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import logimg from "@/app/assets/loginimg.png";
import phone from "@/app/assets/Phone.png";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Input } from "@/components/ui/input";
import { jwtDecode } from "jwt-decode";

export default function VerificationForm() {
  const router = useRouter();
  const [verificationCode, setVerificationCode] = useState("");

  const token = localStorage.getItem("token");
     if (!token) {
      return alert("no token found")
     }

     const decodedToken: any = jwtDecode(token);
     const phoneNumber = decodedToken?.phoneNumber;

  const handleVerify = async () => {



    const verificationId = localStorage.getItem("verificationId");

    if (!verificationId || !phoneNumber) {
      toast.error("Verification ID or phone number not found.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/auth/verify-sms", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phoneNumber, code: verificationCode }),
      });

      if (response.ok) {
        toast.success("Verification successful!");
        const role = decodedToken?.role;

        if (role === "admin") {
          // Redirect to /admin if the user is an admin
          setTimeout(() => router.push("/admin"), 300);
        } else {
                  // Redirect to SMS verification page

          setTimeout(() => router.push("/dashboard/main"), 300);
        }

      } else {
        toast.error("Invalid verification code.");
      }
    } catch (error) {
      console.error("Error verifying SMS:", error);
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <div className="flex h-screen w-full">
      {/* Left side - Blue panel */}
      <div className="hidden md:flex md:w-1/2 bg-blue-100 flex-col items-center justify-center relative p-8">
        <div className="max-w-md mx-auto flex flex-col items-center">
          <div className="relative w-64 h-64 mb-6">
            <Image
              src={logimg}
              alt="Person with credit card illustration"
              width={240}
              height={240}
              className="object-contain"
            />
          </div>

          <h2 className="text-2xl font-bold text-center mb-2">
            Receive payments from any banking system
          </h2>

          <p className="text-center text-gray-600 mb-8">
            Connect your bank card and create accounts in the desired currency.
          </p>

          <div className="flex space-x-2 mt-4">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <div className="w-2 h-2 rounded-full bg-blue-300"></div>
            <div className="w-2 h-2 rounded-full bg-blue-300"></div>
          </div>
        </div>
      </div>

      {/* Right side - Verification form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <h3 className="text-gray-500 mb-2">Verification form</h3>
            <h2 className="text-xl font-semibold mb-6">Second Step Verification</h2>

            <div className="flex justify-center mb-6">
              <Image src={phone} alt="Phone icon" width={60} height={100} className="object-contain" />
            </div>

            <p className="text-sm text-gray-600 mb-1">Enter the verification code we sent to</p>
            <p className="text-sm font-medium mb-6">+21650456573</p> {/* Replace dynamically */}
          </div>

          <div className="space-y-4">
          <InputOTP
  maxLength={6}
  onChange={setVerificationCode}
  value={verificationCode}
  className="flex justify-center space-x-4"
>
  <InputOTPGroup className="space-x-2">
    <InputOTPSlot
      index={0}
      className="w-14 h-14 text-2xl text-center font-bold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-400"
    />
    <InputOTPSlot
      index={1}
      className="w-14 h-14 text-2xl text-center font-bold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-400"
    />
    <InputOTPSlot
      index={2}
      className="w-14 h-14 text-2xl text-center font-bold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-400"
    />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup className="space-x-2">
    <InputOTPSlot
      index={3}
      className="w-14 h-14 text-2xl text-center font-bold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-400"
    />
    <InputOTPSlot
      index={4}
      className="w-14 h-14 text-2xl text-center font-bold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-400"
    />
    <InputOTPSlot
      index={5}
      className="w-14 h-14 text-2xl text-center font-bold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-400"
    />
  </InputOTPGroup>
</InputOTP>




            <Button
              onClick={handleVerify}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-md"
            >
              Submit
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
