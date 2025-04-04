"use client"

import * as React from "react"
import { Check, Edit, Plus, Save, Trash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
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

// Sample fee data
const feeStructures = [
  {
    id: "1",
    name: "Standard Transfer Fee",
    type: "percentage",
    value: 1.5,
    minAmount: 1.0,
    maxAmount: 50.0,
    active: true,
    appliesTo: "transfers",
    createdAt: "2023-01-15T10:30:00Z",
    updatedAt: "2023-03-20T14:45:00Z",
  },
  {
    id: "2",
    name: "Premium User Transfer Fee",
    type: "percentage",
    value: 0.75,
    minAmount: 0.5,
    maxAmount: 25.0,
    active: true,
    appliesTo: "transfers",
    createdAt: "2023-01-15T10:35:00Z",
    updatedAt: "2023-03-20T14:50:00Z",
  },
  {
    id: "3",
    name: "Withdrawal Fee",
    type: "fixed",
    value: 2.5,
    minAmount: 2.5,
    maxAmount: 2.5,
    active: true,
    appliesTo: "withdrawals",
    createdAt: "2023-01-15T10:40:00Z",
    updatedAt: "2023-03-20T14:55:00Z",
  },
  {
    id: "4",
    name: "International Transfer Fee",
    type: "percentage",
    value: 3.0,
    minAmount: 5.0,
    maxAmount: 100.0,
    active: true,
    appliesTo: "international",
    createdAt: "2023-01-15T10:45:00Z",
    updatedAt: "2023-03-20T15:00:00Z",
  },
  {
    id: "5",
    name: "Express Transfer Fee",
    type: "fixed",
    value: 10.0,
    minAmount: 10.0,
    maxAmount: 10.0,
    active: false,
    appliesTo: "express",
    createdAt: "2023-01-15T10:50:00Z",
    updatedAt: "2023-03-20T15:05:00Z",
  },
]

// Sample fee revenue data
const feeRevenueData = [
  { month: "Jan", amount: 12450 },
  { month: "Feb", amount: 14200 },
  { month: "Mar", amount: 15800 },
  { month: "Apr", amount: 16500 },
  { month: "May", amount: 18200 },
  { month: "Jun", amount: 19500 },
]

export default function FeeManagement() {
  const [showAddFeeDialog, setShowAddFeeDialog] = React.useState(false)
  const [editingFeeId, setEditingFeeId] = React.useState<string | null>(null)

  const [newFee, setNewFee] = React.useState({
    name: "",
    type: "percentage",
    value: 0,
    minAmount: 0,
    maxAmount: 0,
    active: true,
    appliesTo: "transfers",
  })

  const handleAddFee = () => {
    // In a real implementation, this would call an API endpoint
    console.log("Adding new fee:", newFee)

    // Reset form and close dialog
    setNewFee({
      name: "",
      type: "percentage",
      value: 0,
      minAmount: 0,
      maxAmount: 0,
      active: true,
      appliesTo: "transfers",
    })
    setShowAddFeeDialog(false)
  }

  const handleToggleFeeStatus = (feeId: string, currentStatus: boolean) => {
    // In a real implementation, this would call an API endpoint
    console.log("Toggling fee status:", { feeId, newStatus: !currentStatus })
  }

  const handleEditFee = (feeId: string) => {
    setEditingFeeId(feeId)
    // In a real implementation, you would pre-fill the form with the fee data
  }

  const handleSaveEdit = (feeId: string) => {
    // In a real implementation, this would call an API endpoint
    console.log("Saving edited fee:", { feeId })
    setEditingFeeId(null)
  }

  const handleDeleteFee = (feeId: string) => {
    // In a real implementation, this would call an API endpoint
    console.log("Deleting fee:", { feeId })
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Fee Management</h1>
        <Button onClick={() => setShowAddFeeDialog(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add New Fee
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Fees Collected (YTD)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$96,650</div>
            <p className="text-xs text-muted-foreground">+15.2% from last year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Fee per Transaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$2.45</div>
            <p className="text-xs text-muted-foreground">-0.3% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Fee Structures</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">Out of 5 total fee structures</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="current">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="current">Current Fee Structure</TabsTrigger>
          <TabsTrigger value="revenue">Fee Revenue</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Fee Structure</CardTitle>
              <CardDescription>Manage your platform's fee structure and pricing</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Min-Max</TableHead>
                    <TableHead>Applies To</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {feeStructures.map((fee) => (
                    <TableRow key={fee.id}>
                      <TableCell className="font-medium">
                        {editingFeeId === fee.id ? <Input defaultValue={fee.name} className="w-full" /> : fee.name}
                      </TableCell>
                      <TableCell>
                        {editingFeeId === fee.id ? (
                          <Select defaultValue={fee.type}>
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="percentage">Percentage</SelectItem>
                              <SelectItem value="fixed">Fixed</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <Badge variant="outline">{fee.type === "percentage" ? "Percentage" : "Fixed"}</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {editingFeeId === fee.id ? (
                          <Input type="number" defaultValue={fee.value.toString()} className="w-full" />
                        ) : fee.type === "percentage" ? (
                          `${fee.value}%`
                        ) : (
                          `$${fee.value.toFixed(2)}`
                        )}
                      </TableCell>
                      <TableCell>
                        {editingFeeId === fee.id ? (
                          <div className="flex gap-2">
                            <Input
                              type="number"
                              defaultValue={fee.minAmount.toString()}
                              className="w-full"
                              placeholder="Min"
                            />
                            <Input
                              type="number"
                              defaultValue={fee.maxAmount.toString()}
                              className="w-full"
                              placeholder="Max"
                            />
                          </div>
                        ) : (
                          `$${fee.minAmount.toFixed(2)} - $${fee.maxAmount.toFixed(2)}`
                        )}
                      </TableCell>
                      <TableCell>
                        {editingFeeId === fee.id ? (
                          <Select defaultValue={fee.appliesTo}>
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="transfers">Transfers</SelectItem>
                              <SelectItem value="withdrawals">Withdrawals</SelectItem>
                              <SelectItem value="international">International</SelectItem>
                              <SelectItem value="express">Express</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          fee.appliesTo.charAt(0).toUpperCase() + fee.appliesTo.slice(1)
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={fee.active}
                            onCheckedChange={() => handleToggleFeeStatus(fee.id, fee.active)}
                          />
                          <span className={fee.active ? "text-green-600" : "text-red-600"}>
                            {fee.active ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {editingFeeId === fee.id ? (
                          <div className="flex gap-2">
                            <Button variant="ghost" size="icon" onClick={() => handleSaveEdit(fee.id)}>
                              <Save className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => setEditingFeeId(null)}>
                              <Trash className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <Button variant="ghost" size="icon" onClick={() => handleEditFee(fee.id)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteFee(fee.id)}>
                              <Trash className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Fee Revenue</CardTitle>
              <CardDescription>Track fee revenue over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <div className="h-full w-full">
                  {/* This would be a chart in the real implementation */}
                  <div className="flex h-full items-end gap-2">
                    {feeRevenueData.map((item, index) => (
                      <div key={index} className="flex flex-1 flex-col items-center">
                        <div
                          className="w-full bg-primary rounded-t-md"
                          style={{ height: `${(item.amount / 20000) * 100}%` }}
                        />
                        <div className="mt-2 text-xs">{item.month}</div>
                        <div className="text-xs font-medium">${item.amount}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Fee Revenue by Type</CardTitle>
                <CardDescription>Breakdown of fee revenue by transaction type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-primary" />
                        <span>Transfers</span>
                      </div>
                      <span className="font-medium">$45,200</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: "47%" }} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-green-500" />
                        <span>Withdrawals</span>
                      </div>
                      <span className="font-medium">$28,750</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: "30%" }} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-amber-500" />
                        <span>International</span>
                      </div>
                      <span className="font-medium">$18,500</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-amber-500" style={{ width: "19%" }} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-purple-500" />
                        <span>Express</span>
                      </div>
                      <span className="font-medium">$4,200</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-purple-500" style={{ width: "4%" }} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Fee Settings</CardTitle>
                <CardDescription>Configure global fee settings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="auto-calculate">Auto-calculate fees</Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically calculate fees based on transaction amount
                      </p>
                    </div>
                    <Switch id="auto-calculate" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="display-fees">Display fees to users</Label>
                      <p className="text-sm text-muted-foreground">Show fee breakdown to users during transactions</p>
                    </div>
                    <Switch id="display-fees" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="premium-discount">Premium user discounts</Label>
                      <p className="text-sm text-muted-foreground">Apply discounted fees for premium users</p>
                    </div>
                    <Switch id="premium-discount" defaultChecked />
                  </div>

                  <div className="pt-4">
                    <Button className="w-full">Save Settings</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add New Fee Dialog */}
      <Dialog open={showAddFeeDialog} onOpenChange={setShowAddFeeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Fee Structure</DialogTitle>
            <DialogDescription>Create a new fee structure for your platform</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="fee-name">Fee Name</Label>
              <Input
                id="fee-name"
                placeholder="e.g., Premium Transfer Fee"
                value={newFee.name}
                onChange={(e) => setNewFee({ ...newFee, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fee-type">Fee Type</Label>
              <Select value={newFee.type} onValueChange={(value) => setNewFee({ ...newFee, type: value })}>
                <SelectTrigger id="fee-type">
                  <SelectValue placeholder="Select fee type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="percentage">Percentage</SelectItem>
                  <SelectItem value="fixed">Fixed Amount</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fee-value">
                {newFee.type === "percentage" ? "Percentage Value (%)" : "Fixed Amount ($)"}
              </Label>
              <Input
                id="fee-value"
                type="number"
                placeholder={newFee.type === "percentage" ? "e.g., 1.5" : "e.g., 2.50"}
                value={newFee.value || ""}
                onChange={(e) => setNewFee({ ...newFee, value: Number.parseFloat(e.target.value) })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="min-amount">Minimum Amount ($)</Label>
                <Input
                  id="min-amount"
                  type="number"
                  placeholder="e.g., 1.00"
                  value={newFee.minAmount || ""}
                  onChange={(e) => setNewFee({ ...newFee, minAmount: Number.parseFloat(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="max-amount">Maximum Amount ($)</Label>
                <Input
                  id="max-amount"
                  type="number"
                  placeholder="e.g., 50.00"
                  value={newFee.maxAmount || ""}
                  onChange={(e) => setNewFee({ ...newFee, maxAmount: Number.parseFloat(e.target.value) })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="applies-to">Applies To</Label>
              <Select value={newFee.appliesTo} onValueChange={(value) => setNewFee({ ...newFee, appliesTo: value })}>
                <SelectTrigger id="applies-to">
                  <SelectValue placeholder="Select transaction type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="transfers">Transfers</SelectItem>
                  <SelectItem value="withdrawals">Withdrawals</SelectItem>
                  <SelectItem value="international">International Transfers</SelectItem>
                  <SelectItem value="express">Express Transfers</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="fee-active"
                checked={newFee.active}
                onCheckedChange={(checked) => setNewFee({ ...newFee, active: checked })}
              />
              <Label htmlFor="fee-active">Active</Label>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddFeeDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddFee}>
              <Check className="mr-2 h-4 w-4" />
              Add Fee
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

