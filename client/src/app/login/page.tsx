"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Image from "next/image";
import logimg from "@/app/assets/loginimg.png";
import  Link  from "next/link";
import { jwtDecode } from "jwt-decode";

export default function Login() {




  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
    console.log("response data : ",data)
        // Store user data and token in localStorage
        localStorage.setItem("token", data.access_token);
        localStorage.setItem("verificationId", data.verificationId);
        toast.success("Login successful! Verification code sent!");
          const decodedToken: any = jwtDecode(data.access_token);
          const role = decodedToken?.role;
         // if we are working with sms  setTimeout(() => router.push("/smsverification"), 300);
         // if we are working on testing
       if (role === "admin") {
          // Redirect to /admin if the user is an admin
          setTimeout(() => router.push("/admin"), 300);
        } else {
                  // Redirect to SMS verification page

          setTimeout(() => router.push("/dashboard/main"), 300);
        }

      } else {
        const errorText = await response.text();
        let errorMessage = "Invalid credentials.";
        try {
          const data = JSON.parse(errorText);
          errorMessage = data.message || errorMessage;
        } catch {
          console.error("Error parsing JSON:", errorText);
        }
        toast.error(errorMessage);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="flex w-full max-w-4xl bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="hidden md:flex flex-1 bg-blue-50 items-center justify-center p-8">
          <div className="text-center">
            <Image src={logimg} alt="Login Illustration" width={300} height={300} />
            <h2 className="mt-4 text-lg font-semibold text-gray-700">
              Receive payments from any banking system
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Connect your bank account to receive secure transactions worldwide.
            </p>
          </div>
        </div>

        <div className="flex-1 p-8">
          <h2 className="text-3xl font-semibold text-gray-700">Login</h2>
          <p className="text-gray-500 mt-2">Please log in to access your account.</p>

          <form className="mt-6 space-y-4" onSubmit={handleLogin}>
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

            <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Login
            </button>
          </form>
          <p className="mt-4 text-center text-gray-600">
          {"Don't have an account?"}
            <Link href="/signup" className="text-blue-600 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
