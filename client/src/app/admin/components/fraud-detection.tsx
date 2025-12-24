"use client"

import * as React from "react"
import {
  ArrowUpDown,
  Search,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

type Transaction = {
  id: number
  amount: string
  category: string
  date: string
  score: number
  senderName: string
  owner: {
    id: number
    email: string
  }
}

export default function FraudDetection() {
  const [searchTerm, setSearchTerm] = React.useState("")
  const [transactions, setTransactions] = React.useState<Transaction[]>([])
  const [totalCount, setTotalCount] = React.useState(0)
  const [blockedCount, setBlockedCount] = React.useState(0)
  const [averageRiskScore, setAverageRiskScore] = React.useState(0)
  const [fraudPreventionRate, setFraudPreventionRate] = React.useState("0")
  const [page, setPage] = React.useState(1)
  const [limit] = React.useState(10)
  const [selectedFilters, setSelectedFilters] = React.useState<string[]>([])
  const [loading, setLoading] = React.useState(false)

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(searchTerm && { search: searchTerm }),
      })
      const res = await fetch(`http://localhost:5000/wallet/admin/flagged-transactions?${params.toString()}`)
      const data = await res.json()
      setTransactions(data.transactions)
      setTotalCount(data.totalCount)

      const blocked = data.transactions.filter((tx: Transaction) => tx.category === 'Blocked Transfer').length
      setBlockedCount(blocked)

      const avgScore = data.transactions.reduce((sum: number, tx: Transaction) => sum + tx.score, 0) / (data.transactions.length || 1)
      setAverageRiskScore(Math.round(avgScore))

      const prevented = data.transactions.filter((tx: Transaction) => tx.score >= 80).length
      const rate = (prevented / (data.transactions.length || 1)) * 100
      setFraudPreventionRate(rate.toFixed(1))

    } catch (error) {
      console.error("Failed to fetch transactions", error)
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    fetchTransactions()
  }, [page, searchTerm])

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    )
  }

  const filteredTransactions = transactions.filter(
    (transaction) => selectedFilters.length === 0
  )

  const handlePrev = () => {
    if (page > 1) setPage((prev) => prev - 1)
  }

  const handleNext = () => {
    if (page < Math.ceil(totalCount / limit)) setPage((prev) => prev + 1)
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Fraud Detection</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Flagged Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCount}</div>
            <p className="text-xs text-muted-foreground">Total flagged</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Blocked Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{blockedCount}</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Risk Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageRiskScore}/100</div>
            <p className="text-xs text-muted-foreground">Live Average</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Fraud Prevention Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{fraudPreventionRate}%</div>
            <p className="text-xs text-muted-foreground">Estimated</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="flagged">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="flagged">Flagged Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="flagged" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Flagged Transactions</CardTitle>
              <CardDescription>Review and manage transactions flagged by the fraud detection system</CardDescription>
              <div className="flex items-center gap-2 mt-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search by email..."
                    className="pl-8"
                    value={searchTerm}
                    onChange={(e) => {
                      setPage(1)
                      setSearchTerm(e.target.value)
                    }}
                  />
                </div>
                {selectedFilters.length > 0 && (
                  <Button variant="outline" onClick={() => setSelectedFilters([])}>
                    Clear Filters ({selectedFilters.length})
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sender</TableHead>
                    <TableHead>
                      <div className="flex items-center gap-1">
                        Amount
                        <ArrowUpDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Risk Score</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">{transaction.senderName}</TableCell>
                      <TableCell>TND {transaction.amount}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`capitalize ${
                            transaction.category === 'Blocked Transfer'
                              ? 'bg-red-500 text-white border-red-500'
                              : ''
                          }`}
                        >
                          {transaction.category}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span
                          className={
                            transaction.score >= 80
                              ? "text-red-500"
                              : transaction.score >= 60
                              ? "text-amber-500"
                              : "text-green-500"
                          }
                        >
                          {transaction.score}/100
                        </span>
                      </TableCell>
                      <TableCell>{new Date(transaction.date).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <div className="flex justify-center items-center mt-6 space-x-2">
                <Button variant="outline" onClick={handlePrev} disabled={page === 1}>
                  Previous
                </Button>
                <span className="text-sm text-muted-foreground">
                  Page {page} of {Math.ceil(totalCount / limit)}
                </span>
                <Button
                  variant="outline"
                  onClick={handleNext}
                  disabled={page >= Math.ceil(totalCount / limit)}
                >
                  Next
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
