"use client";

import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function FailurePage() {
  const router = useRouter();

  return (
    <div className="flex h-screen items-center justify-center bg-red-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-sm">
        <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-red-700">Payment Failed</h1>
        <p className="text-gray-600 mt-2">Something went wrong. Please try again later.</p>

        <Button
          className="mt-6 bg-red-600 hover:bg-red-700 text-white w-full"
          onClick={() => router.push("/dashboard/main")}
        >
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
