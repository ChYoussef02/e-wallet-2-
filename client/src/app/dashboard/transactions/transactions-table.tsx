"use client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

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

interface TransactionsTableProps {
  transactions: Transaction[];
}

export default function TransactionsTable({ transactions }: TransactionsTableProps) {
  return (
    <div className="bg-white rounded-lg border border-[#EAECF0]">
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
          {transactions.map((transaction) => (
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
                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium`}>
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
              <TableCell className="text-[#475467]">  {format(new Date(transaction.date), 'yyyy-MM-dd HH:mm')}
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
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
