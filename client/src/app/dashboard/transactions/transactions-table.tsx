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

              <TableCell className={transaction.category === "Deposit" ? "text-[#12B76A]" : "text-[#F04438]"}>
                {transaction.category === "Deposit" ? "+ " : "- "}${Math.abs(transaction.amount).toFixed(2)}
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
                <Badge variant="outline" className="rounded-full border">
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
