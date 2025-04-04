"use client";
import { useEffect, useState } from "react";
import TransactionsTable from "./transactions-table";
import { Button } from "@/components/ui/button";
import { BanknoteIcon as Bank, History } from "lucide-react";
import { jwtDecode } from "jwt-decode";

export default function TransactionHistoryPage() {
  const [transactions, setTransactions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [balance, setBalance] = useState(0);


  interface Transaction {
    id: number;
    name: string;
    amount: number;
    status: string;
    date: Date;
    category: string;
    note?: string;
    owner: number;
  }

  const token = localStorage.getItem("token");
  if (!token) {
    alert("No token found. Please log in again.");
    return;
  }

  const decodedToken: any = jwtDecode(token);
  const userId = decodedToken?.id;

  useEffect(() => {
    if (userId) {
      fetchTransactions(userId, currentPage);
      fetchBalance(userId);
    }
  }, [currentPage]);

  async function fetchBalance(userId: number) {
    try {
      const response = await fetch(`http://localhost:5000/wallet/balance/${userId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch balance");
      }
      const data = await response.json();
      setBalance(data);
    } catch (error) {
      console.error("Error fetching balance:", error);
    }
  }

  async function fetchTransactions(userId: number, page: number) {
    try {
      const response = await fetch(
        `http://localhost:5000/wallet/transactions?userId=${userId}&page=${page}&pageSize=7`
      );
      const data = await response.json();
      if (data.transactions) {
        // Sort transactions by date (newest first)

        const sortedTransactions = data.transactions.sort(
          (a:Transaction, b:Transaction) =>  new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        setTransactions(sortedTransactions);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  }

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#101828]">Transaction history</h1>
          <p className="text-[#667085]">Gain Insights and Track Your Transactions Over Time</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Bank className="w-4 h-4" />
          Select Account
        </Button>
      </div>

      <div className="bg-[#1570ef] text-white rounded-xl p-6 mb-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-semibold mb-1">Chase</h2>
            <p className="text-[#fff]/80">Chase Growth Savings Account</p>
          </div>
          <div className="text-right">
            <p className="text-sm mb-1">Current Balance</p>
            <p className="text-2xl font-semibold">${balance}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-[#101828]">Transaction history</h3>
        <Button variant="outline" className="gap-2">
          <History className="w-4 h-4" />
          Apply filter
        </Button>
      </div>

      <div className="bg-white rounded-lg border border-[#EAECF0] overflow-hidden">
        <TransactionsTable transactions={transactions} />

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-[#EAECF0]">
          <Button variant="ghost" onClick={handlePrevious} disabled={currentPage === 1}>
            Previous
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="min-w-[40px] h-10">
              {currentPage}
            </Button>
          </div>
          <Button variant="ghost" onClick={handleNext} disabled={currentPage === totalPages}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}





