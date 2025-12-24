"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


  interface Transaction {
    id: number;
    name: string;
    amount: number;
    status: string;
    date: string;
    category: string;
    note?: string;
    owner: number;
  }


export default function Transactions({ balance, userId,fullName }: { balance: number; userId: number ; fullName:string }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const token = localStorage.getItem("token");


  useEffect(() => {
    async function fetchTransactions() {
      try {
        const response = await fetch(`http://localhost:5000/wallet/transactions/home?userId=${userId}`);
        const data = await response.json();
        setTransactions(data);
      } catch (error) {
        console.error("Error fetching transactions:", error);
      }
    }

    fetchTransactions();
  }, []);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-[#0179fe] text-white w-10 h-10 rounded-full flex items-center justify-center font-medium">
             {fullName[0].toUpperCase()}
            </div>
            <div>
              <h3 className="font-medium">Latest Transactions</h3>
              <div className="text-[#0179fe] font-medium">TND {balance.toLocaleString(undefined, {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  })}</div>
            </div>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Category</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.length > 0 ? (
              transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell
  className={
    ["Withdraw", "Transfer"].includes(transaction.category)
      ? "text-[#F04438]" // red
      : ["Deposit", "Funding Wallet"].includes(transaction.category)
      ? "text-[#12B76A]" // green
      : "text-gray-800" // fallback/default
  }
>
  {["Deposit", "Funding Wallet"].includes(transaction.category) ? "+ " : "- "}
  TND{" "}
  {transaction.amount.toLocaleString(undefined, {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  })}
</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          transaction.status === "PENDING"
                            ? "bg-[#344054]"
                            : transaction.status === "SUCCESS"
                            ? "bg-[#027A48]"
                            : "bg-[#B42318]"
                        }`}
                      />
                      {transaction.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-[#475467]">
                    {format(new Date(transaction.date), "yyyy-MM-dd HH:mm")}
                  </TableCell>
                  <TableCell>
  <Badge
    variant="outline"
    className={`rounded-full border-none text-white font-medium px-3 py-1 ${
      transaction.category === "Deposit"
        ? "bg-[#12B76A]" // green
        : transaction.category === "Funding Wallet"
        ? "bg-[#EAB308]" // yellow
        : transaction.category === "Withdraw" || transaction.category === "Transfer"
        ? "bg-[#F04438]" // red
        : "bg-gray-500"
    }`}
  >
    {transaction.category}
  </Badge>
</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-gray-500">
                  No recent transactions
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
