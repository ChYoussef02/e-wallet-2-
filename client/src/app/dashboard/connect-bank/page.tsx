"use client"

import { useState } from "react";
import { BanknoteIcon, LinkIcon } from "lucide-react";
import {jwtDecode} from "jwt-decode";
import { toast } from "react-toastify";

export default function ConnectBank() {
  const [amount, setAmount] = useState("5000");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRecharge = async () => {
   const token = localStorage.getItem("token");

    if (!token) {
      alert("No token found. Please log in again.");
      return;
    }

    // Decode token to extract userId
    const decodedToken: any = jwtDecode(token);
    const userId = decodedToken?.id
    console.log("decoded token : ", decodedToken)
    console.log(userId)

    if (!userId) {
      alert("Invalid token. Please log in again.");
      return;
    }


    if (!amount || !firstName || !lastName || !email || !phoneNumber) {
      alert("Please fill in all required fields.");
      return;
    }
    if(amount < "5000"){
      alert('you can charge 5 TND at minimum ')
    }
    setLoading(true);
    try {
        const response = await fetch("http://localhost:5000/payments/initiate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              amount : Number(amount),
              firstName,
              lastName,
              phoneNumber,
              email,
              userId : String(userId) ,
            }),

          });
            console.log(response)
            if (!response.ok) throw new Error("Failed to initiate payment");

            const data = await response.json();
            window.location.href = data.payUrl;
          } catch (error) {
            console.error("Error initiating payment:", error);
          } finally {
            setLoading(false);
          }
  };

  return (
    <div className="flex-1 p-6">
      <h1 className="text-2xl font-semibold mb-2">Connect Bank</h1>
      <p className="text-gray-600 mb-6">
        Securely connect your bank account to charge your wallet and make transactions effortlessly.
      </p>

      {/* Bank Connection Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
        <div className="flex items-center gap-3 mb-4">
          <BanknoteIcon className="h-8 w-8 text-[#0179fe]" />
          <h2 className="text-lg font-semibold">Link Your Bank Account</h2>
        </div>
        <p className="text-gray-500 mb-4">
          Add your bank details and securely charge your wallet using Konnect payment gateway.
        </p>

        <div className="space-y-4">
          <input
            type="number"
            placeholder="Amount (TND)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        <button
          onClick={handleRecharge}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3 bg-[#0179fe] text-white font-semibold rounded-lg hover:bg-[#0066cc] mt-4"
        >
          <LinkIcon className="h-5 w-5" />
          {loading ? "Processing..." : "Open Konnect Payment Gateway"}
        </button>
      </div>

      {/* How It Works Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">How It Works</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>Enter the amount and your personal details.</li>
          <li>Click the button to open the **Konnect Payment Gateway**.</li>
          <li>Enter your bank details securely.</li>
          <li>Confirm the transaction and enjoy seamless payments.</li>
        </ul>
      </div>
    </div>
  );
}
