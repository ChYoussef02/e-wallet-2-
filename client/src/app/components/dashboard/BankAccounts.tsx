"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function HomePage({ balance }: { balance: number }) {
  return (
    <div className="space-y-6">
      {/* Balance Overview Card */}
      <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg">
        <CardContent className="p-6 flex flex-col items-center">
          <h3 className="text-lg font-medium">Total Balance</h3>
          <div className="text-4xl font-bold mt-2">TND {balance.toLocaleString(undefined, {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  })}</div>
        </CardContent>
      </Card>

      {/* Bank Accounts Section */}
      <Card className="shadow-md">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Charge Your Wallet  </h3>
            <Link href="/dashboard/connect-bank">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              Charge
            </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
