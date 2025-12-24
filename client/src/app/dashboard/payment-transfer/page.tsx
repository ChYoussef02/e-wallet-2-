"use client"
import {  useState } from "react";
import { toast } from "react-toastify";
import {jwtDecode} from "jwt-decode";

export default function PaymentTransfer() {


  const [recipientIdentifier, setRecipientIdentifier] = useState("");
  const [amount, setAmount] = useState(5000);
  const [note, setNote] = useState(""); // lezm todhhor fel notification au moin
  const [isLoading, setIsLoading] = useState(false);



  const handleTransfer = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("No token found. Please log in again.");
      return;
    }

    const decodedToken: any = jwtDecode(token);
        const userId = decodedToken?.id






    if (! recipientIdentifier|| !amount) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if(amount < 5000) {
      toast.error("you cant send inferiour amount to 5000 millimes wich is 5 TND ")
      return;
    }

    setIsLoading(true);

    try {
      console.log(userId)

      const ipData = await fetch("https://api.ipify.org?format=json");
    const { ip } = await ipData.json();
    const deviceId = navigator.userAgent;
    console.log("ip : " ,ip , "device Id :" ,deviceId);


      const response = await fetch("http://localhost:5000/wallet/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" ,
        },
        body: JSON.stringify({
          recipientIdentifier,
          amount,
          note,
          userId,
          ipAddress: ip,
          deviceId: deviceId,

        }),
      });

      if (response.ok) {
        await response.json();
        toast.success(`Transaction Successful! `);
        setRecipientIdentifier("");
        setAmount(0);
        setNote("");
      }else if (response.status === 403 ) {
        toast.error("Your account is frozen and cannot perform transactions.");
      }  else {
        const data = await response.json();
        toast.error(data.message || "Transaction failed.");
      }
    } catch  {
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 p-6">
      <h1 className="text-2xl font-semibold mb-2">Payment Transfer</h1>
      <p className="text-gray-600 mb-6">
        Please provide any specific details or notes related to the payment transfer
      </p>

      {/* Transfer Details Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
        <h2 className="text-lg font-semibold mb-4">Transfer details</h2>
        <p className="text-sm text-gray-500 mb-4">Enter the details of the recipient</p>

        {/* Bank Account Details Section */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-lg font-semibold mb-4">Bank account details</h2>
          <p className="text-sm text-gray-500 mb-4">Enter the bank account details of the recipient</p>

          {/* Recipient Identifier Input */}
          <div className="mb-4">
            <label className="text-sm font-medium">Recipient Email or Phone Number</label>
            <input
                 type="text"
                 className="w-full mt-2 p-3 border rounded-lg"
                 placeholder="Email or Phone Number"
                 value={recipientIdentifier}
                 onChange={(e) => setRecipientIdentifier(e.target.value)}
            />
          </div>

          {/* Amount Input */}
          <div className="mb-6">
            <label className="text-sm font-medium">Amount</label>
            <input
              type="number"
              className="w-full mt-2 p-3 border rounded-lg"
              placeholder="40000"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
          </div>

          {/* Transfer Note Input */}
          <div>
            <label className="text-sm font-medium">Transfer Note (Optional)</label>
            <textarea
              className="w-full mt-2 p-3 border rounded-lg text-gray-700"
              rows={4}
              placeholder="Provide any additional information or instructions related to the transfer"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

        </div>

        {/* Transfer Button */}
        <button
          onClick={handleTransfer}
          className={`w-full py-3 font-semibold rounded-lg transition ${
            isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-[#0179fe] text-white hover:bg-[#0066cc]"
          }`}
          disabled={isLoading}
        >
          {isLoading ? "Processing..." : "Transfer Funds"}
        </button>
      </div>
    </div>
  );
}
