"use client"

import * as React from "react"
import { AlertTriangle, ArrowUpDown, Check, Filter, MoreHorizontal, Search, Shield, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"

// Sample flagged transactions
const flaggedTransactions = [
  {
    id: "1",
    userId: "user_123",
    userName: "John Doe",
    amount: 5000,
    type: "withdrawal",
    status: "flagged",
    reason: "amount_threshold",
    date: "2023-04-01T14:30:00Z",
    riskScore: 85,
  },
  {
    id: "2",
    userId: "user_456",
    userName: "Jane Smith",
    amount: 3500,
    type: "international",
    status: "flagged",
    reason: "unusual_location",
    date: "2023-04-02T09:15:00Z",
    riskScore: 75,
  },
  {
    id: "3",
    userId: "user_789",
    userName: "Robert Johnson",
    amount: 2000,
    type: "transfer",
    status: "flagged",
    reason: "multiple_attempts",
    date: "2023-04-02T16:45:00Z",
    riskScore: 65,
  },
  {
    id: "4",
    userId: "user_101",
    userName: "Emily Davis",
    amount: 7500,
    type: "withdrawal",
    status: "flagged",
    reason: "amount_threshold",
    date: "2023-04-03T11:20:00Z",
    riskScore: 90,
  },
  {
    id: "5",
    userId: "user_202",
    userName: "Michael Wilson",
    amount: 1500,
    type: "transfer",
    status: "flagged",
    reason: "suspicious_recipient",
    date: "2023-04-03T08:50:00Z",
    riskScore: 60,
  },
]

// Sample fraud rules
const fraudRules = [
  {
    id: "1",
    name: "Large Transaction Amount",
    description: "Flag transactions above a certain threshold",
    condition: "amount > $3,000",
    action: "flag",
    active: true,
  },
  {
    id: "2",
    name: "Multiple Failed Attempts",
    description: "Flag accounts with multiple failed transaction attempts",
    condition: "failed_attempts > 3 within 24 hours",
    action: "flag",
    active: true,
  },
  {
    id: "3",
    name: "Unusual Location",
    description: "Flag transactions from unusual geographic locations",
    condition: "location != user_common_locations",
    action: "flag",
    active: true,
  },
  {
    id: "4",
    name: "Rapid Successive Transactions",
    description: "Flag multiple transactions in a short time period",
    condition: "transactions > 5 within 1 hour",
    action: "flag",
    active: true,
  },
  {
    id: "5",
    name: "New Account Large Withdrawal",
    description: "Flag large withdrawals from new accounts",
    condition: "account_age < 30 days AND withdrawal > $1,000",
    action: "block",
    active: false,
  },
]

export default function FraudDetection() {
  const [searchTerm, setSearchTerm] = React.useState("")
  const [selectedTransaction, setSelectedTransaction] = React.useState<(typeof flaggedTransactions)[0] | null>(null)
  const [showTransactionDetails, setShowTransactionDetails] = React.useState(false)
  const [selectedFilters, setSelectedFilters] = React.useState<string[]>([])
  const [showFilters, setShowFilters] = React.useState(false)

  const filteredTransactions = flaggedTransactions.filter(
    (transaction) =>
      (transaction.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.userId.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedFilters.length === 0 || selectedFilters.includes(transaction.reason)),
  )

  const handleViewTransaction = (transaction: (typeof flaggedTransactions)[0]) => {
    setSelectedTransaction(transaction)
    setShowTransactionDetails(true)
  }

  const handleApproveTransaction = (transactionId: string) => {
    // In a real implementation, this would call an API endpoint
    console.log("Approving transaction:", transactionId)
    setShowTransactionDetails(false)
  }

  const handleBlockTransaction = (transactionId: string) => {
    // In a real implementation, this would call an API endpoint
    console.log("Blocking transaction:", transactionId)
    setShowTransactionDetails(false)
  }

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev) => (prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]))
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Fraud Detection</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowFilters(true)}>
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
          <Button>
            <Shield className="mr-2 h-4 w-4" />
            Manage Rules
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Flagged Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Blocked Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Risk Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">72/100</div>
            <p className="text-xs text-muted-foreground">+5 from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Fraud Prevention Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.5%</div>
            <p className="text-xs text-muted-foreground">+0.5% from last month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="flagged">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="flagged">Flagged Transactions</TabsTrigger>
          <TabsTrigger value="rules">Fraud Rules</TabsTrigger>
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
                    placeholder="Search by user name or ID..."
                    className="pl-8"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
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
                    <TableHead>User</TableHead>
                    <TableHead>
                      <div className="flex items-center gap-1">
                        Amount
                        <ArrowUpDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Flag Reason</TableHead>
                    <TableHead>Risk Score</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">{transaction.userName}</TableCell>
                      <TableCell>${transaction.amount.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="destructive" className="capitalize">
                          {transaction.reason.replace("_", " ")}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span
                            className={
                              transaction.riskScore >= 80
                                ? "text-red-500"
                                : transaction.riskScore >= 60
                                  ? "text-amber-500"
                                  : "text-green-500"
                            }
                          >
                            {transaction.riskScore}/100
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(transaction.date).toLocaleString()}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" onClick={() => handleViewTransaction(transaction)}>
                          Review
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Fraud Detection Rules</CardTitle>
              <CardDescription>Configure and manage rules for automatic fraud detection</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button>
                  <Shield className="mr-2 h-4 w-4" />
                  Add New Rule
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rule Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fraudRules.map((rule) => (
                    <TableRow key={rule.id}>
                      <TableCell className="font-medium">{rule.name}</TableCell>
                      <TableCell>{rule.description}</TableCell>
                      <TableCell>
                        <code className="rounded bg-muted px-1 py-0.5 text-sm">{rule.condition}</code>
                      </TableCell>
                      <TableCell>
                        <Badge variant={rule.action === "flag" ? "default" : "destructive"}>
                          {rule.action.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={rule.active ? "outline" : "secondary"}>
                          {rule.active ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>Edit Rule</DropdownMenuItem>
                            <DropdownMenuItem>{rule.active ? "Deactivate" : "Activate"} Rule</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">Delete Rule</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Transaction Details Dialog */}
      <Dialog open={showTransactionDetails} onOpenChange={setShowTransactionDetails}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Transaction Details</DialogTitle>
            <DialogDescription>Review flagged transaction and take appropriate action</DialogDescription>
          </DialogHeader>

          {selectedTransaction && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">User Information</h3>
                  <div className="mt-2 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Name:</span>
                      <span className="font-medium">{selectedTransaction.userName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">User ID:</span>
                      <span className="font-medium">{selectedTransaction.userId}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Transaction Information</h3>
                  <div className="mt-2 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Amount:</span>
                      <span className="font-medium">${selectedTransaction.amount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Type:</span>
                      <span className="font-medium capitalize">{selectedTransaction.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Date:</span>
                      <span className="font-medium">{new Date(selectedTransaction.date).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Risk Assessment</h3>
                <div className="mt-2 space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-sm">Risk Score:</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span
                          className={
                            selectedTransaction.riskScore >= 80
                              ? "text-red-500 font-bold"
                              : selectedTransaction.riskScore >= 60
                                ? "text-amber-500 font-bold"
                                : "text-green-500 font-bold"
                          }
                        >
                          {selectedTransaction.riskScore}/100
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {selectedTransaction.riskScore >= 80
                            ? "High Risk"
                            : selectedTransaction.riskScore >= 60
                              ? "Medium Risk"
                              : "Low Risk"}
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full rounded-full bg-muted overflow-hidden">
                        <div
                          className={
                            selectedTransaction.riskScore >= 80
                              ? "h-full bg-red-500"
                              : selectedTransaction.riskScore >= 60
                                ? "h-full bg-amber-500"
                                : "h-full bg-green-500"
                          }
                          style={{ width: `${selectedTransaction.riskScore}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm">Flag Reason:</span>
                    <div className="mt-1 rounded-md border border-destructive/50 bg-destructive/10 p-3">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                        <span className="font-medium capitalize text-destructive">
                          {selectedTransaction.reason.replace("_", " ")}
                        </span>
                      </div>
                      <p className="mt-1 text-sm">
                        {selectedTransaction.reason === "amount_threshold" &&
                          "Transaction amount exceeds the normal threshold for this user or account type."}
                        {selectedTransaction.reason === "unusual_location" &&
                          "Transaction initiated from an unusual or suspicious geographic location."}
                        {selectedTransaction.reason === "multiple_attempts" &&
                          "Multiple transaction attempts in a short time period."}
                        {selectedTransaction.reason === "suspicious_recipient" &&
                          "Recipient has been flagged in our system or matches patterns of suspicious activity."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-muted-foreground">User Transaction History</h3>
                <div className="mt-2 border rounded-md">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>{new Date().toLocaleDateString()}</TableCell>
                        <TableCell>Transfer</TableCell>
                        <TableCell>$250.00</TableCell>
                        <TableCell>
                          <Badge variant="default">Success</Badge>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>{new Date(Date.now() - 86400000).toLocaleDateString()}</TableCell>
                        <TableCell>Deposit</TableCell>
                        <TableCell>$500.00</TableCell>
                        <TableCell>
                          <Badge variant="default">Success</Badge>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>{new Date(Date.now() - 172800000).toLocaleDateString()}</TableCell>
                        <TableCell>Withdrawal</TableCell>
                        <TableCell>$100.00</TableCell>
                        <TableCell>
                          <Badge variant="default">Success</Badge>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowTransactionDetails(false)}>
                Close
              </Button>
              <Button variant="destructive" onClick={() => handleBlockTransaction(selectedTransaction?.id || "")}>
                <X className="mr-2 h-4 w-4" />
                Block Transaction
              </Button>
              <Button variant="default" onClick={() => handleApproveTransaction(selectedTransaction?.id || "")}>
                <Check className="mr-2 h-4 w-4" />
                Approve Transaction
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Filters Dialog */}
      <Dialog open={showFilters} onOpenChange={setShowFilters}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Filter Transactions</DialogTitle>
            <DialogDescription>Select filters to narrow down flagged transactions</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Flag Reason</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="amount_threshold"
                    checked={selectedFilters.includes("amount_threshold")}
                    onCheckedChange={() => toggleFilter("amount_threshold")}
                  />
                  <label htmlFor="amount_threshold" className="text-sm">
                    Amount Threshold
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="unusual_location"
                    checked={selectedFilters.includes("unusual_location")}
                    onCheckedChange={() => toggleFilter("unusual_location")}
                  />
                  <label htmlFor="unusual_location" className="text-sm">
                    Unusual Location
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="multiple_attempts"
                    checked={selectedFilters.includes("multiple_attempts")}
                    onCheckedChange={() => toggleFilter("multiple_attempts")}
                  />
                  <label htmlFor="multiple_attempts" className="text-sm">
                    Multiple Attempts
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="suspicious_recipient"
                    checked={selectedFilters.includes("suspicious_recipient")}
                    onCheckedChange={() => toggleFilter("suspicious_recipient")}
                  />
                  <label htmlFor="suspicious_recipient" className="text-sm">
                    Suspicious Recipient
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium">Risk Score</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="high_risk" />
                  <label htmlFor="high_risk" className="text-sm">
                    High Risk (80-100)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="medium_risk" />
                  <label htmlFor="medium_risk" className="text-sm">
                    Medium Risk (60-79)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="low_risk" />
                  <label htmlFor="low_risk" className="text-sm">
                    Low Risk (0-59)
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium">Transaction Type</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="withdrawal" />
                  <label htmlFor="withdrawal" className="text-sm">
                    Withdrawal
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="transfer" />
                  <label htmlFor="transfer" className="text-sm">
                    Transfer
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="international" />
                  <label htmlFor="international" className="text-sm">
                    International
                  </label>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedFilters([])}>
              Reset Filters
            </Button>
            <Button onClick={() => setShowFilters(false)}>Apply Filters</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

