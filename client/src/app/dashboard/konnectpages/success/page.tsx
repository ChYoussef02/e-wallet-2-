"use client";

import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function SuccessPage() {
  const router = useRouter();

  return (
    <div className="flex h-screen items-center justify-center bg-green-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-sm">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-green-700">Payment Successful!</h1>
        <p className="text-gray-600 mt-2">Your transaction has been completed successfully.</p>

        <Button
          className="mt-6 bg-green-600 hover:bg-green-700 text-white w-full"
          onClick={() => router.push("/dashboard/main")}
        >
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
