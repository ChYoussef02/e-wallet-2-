"use client"

import * as React from "react"
import { Check, Edit, Plus, Save, Trash, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "react-toastify"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Define the FeeStructure interface based on the backend entity
interface FeeStructure {
  id: number
  name: string
  type: "percentage" | "fixed"
  value: number
  active: boolean
  appliesTo: string
  createdAt: string
  updatedAt: string

}



// API base URL - adjust this to match your backend URL
const API_BASE_URL = "http://localhost:5000"

export default function FeeManagement() {
  const [editingFeeId, setEditingFeeId] = React.useState<number | null>(null)
  const [feeStructures, setFeeStructures] = React.useState<FeeStructure[]>([])
  const [isLoading, setIsLoading] = React.useState(false)
  const [totalFees, setTotalFees] = React.useState(0)
  const [editFormData, setEditFormData] = React.useState<Partial<FeeStructure>>({})
  const [transactionCount, setTransactionCount] = React.useState(0)
  const [averageFee, setAverageFee] = React.useState(0)



  // Fetch fee structures and total fees on component mount
  React.useEffect(() => {
    fetchAllData()
  }, [])

  const fetchAllData = async () => {
    try {
      setIsLoading(true)

      // Fetch total fees
      const totalFeesRes = await fetch(`${API_BASE_URL}/wallet/total-fees`)
      const totalFeesData = await totalFeesRes.json()
      setTotalFees(totalFeesData)

      // Fetch transaction count
      const transactionCountRes = await fetch(`${API_BASE_URL}/wallet/transaction-count`)
      const transactionCountData = await transactionCountRes.json()
      setTransactionCount(transactionCountData)

      console.log("Fees:", totalFeesData, "Count:", transactionCountData)

      // Calculate average
      if (transactionCountData > 0) {
        const average = Number(totalFeesData) / Number(transactionCountData)
        setAverageFee(average)
        console.log("Average Fee:", average)
      }

      // Fetch fee structures
      const feeStructuresRes = await fetch(`${API_BASE_URL}/fee-management/all-fees`)
      const feeStructuresData = await feeStructuresRes.json()
      setFeeStructures(feeStructuresData)

    } catch (error) {
      console.error("Error fetching data", error)
      toast.error("Error loading dashboard data")
    } finally {
      setIsLoading(false)
    }
  }





  // Toggle fee structure status
  const handleToggleFeeStatus = async (feeId: number, currentStatus: boolean) => {
    try {
      setIsLoading(true)
      const response = await fetch(`${API_BASE_URL}/fee-management/status/${feeId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ currentStatus }),
      })

      if (!response.ok) {
        throw new Error("Failed to toggle fee status")
      }

      const updatedFee = await response.json()
      setFeeStructures((prev) => prev.map((fee) => (fee.id === feeId ? updatedFee : fee)))
      toast.success("updated successfully ")
    } catch (error) {
      console.error("Error toggling fee status:", error)
      toast.error("error updating .. ")

    } finally {
      setIsLoading(false)
    }
  }

  // Prepare to edit a fee structure
  const handleEditFee = (fee: FeeStructure) => {
    setEditingFeeId(fee.id)
    setEditFormData({
      name: fee.name,
      type: fee.type,
      value: fee.value,
      appliesTo: fee.appliesTo,
      active: fee.active,

    })
  }

  // Save edited fee structure
  const handleSaveEdit = async (feeId: number) => {
    try {
      setIsLoading(true)
      const response = await fetch(`${API_BASE_URL}/fee-management/${feeId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editFormData),
      })

      if (!response.ok) {
        throw new Error("Failed to update fee structure")
      }

      const updatedFee = await response.json()
      setFeeStructures((prev) => prev.map((fee) => (fee.id === feeId ? updatedFee : fee)))
      setEditingFeeId(null)
      setEditFormData({})
      toast.success("updated successfully")

    } catch (error) {
      console.error("Error updating fee:", error)
      toast.error("error updating")

    } finally {
      setIsLoading(false)
    }
  }

  // Delete a fee structure
  const handleDeleteFee = async (feeId: number) => {
    try {
      setIsLoading(true)
      const response = await fetch(`${API_BASE_URL}/fee-management/delete-fee/${feeId}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Failed to delete fee structure")
      }

      setFeeStructures((prev) => prev.filter((fee) => fee.id !== feeId))
      toast.success('deleted successfully')

    } catch (error) {
      console.error("Error deleting fee:", error)
      toast.error('error deleting fee')

    } finally {
      setIsLoading(false)
    }
  }

  // Handle changes to the edit form
  const handleEditFormChange = (field: string, value: any) => {
    setEditFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <div className="p-6 w-full max-w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Fee Management</h1>

      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Fees Collected </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">TND {totalFees.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+15.2% from last year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Fee per Transaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">TND {averageFee.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">-0.3% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Fee Structures</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{feeStructures.filter((fee) => fee.active).length}</div>
            <p className="text-xs text-muted-foreground">Out of {feeStructures.length} total fee structures</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="current">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="current">Current Fee Structure</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Fee Structure</CardTitle>
              <CardDescription>Manage your platform's fee structure and pricing</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center items-center h-40">
                  <p>Loading fee structures...</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>Applies To</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {feeStructures.map((fee) => (
                      <TableRow key={fee.id}>
                        <TableCell className="font-medium">
                          {editingFeeId === fee.id ? (
                            <Input
                              value={editFormData.name || ""}
                              onChange={(e) => handleEditFormChange("name", e.target.value)}
                              className="w-full"
                            />
                          ) : (
                            fee.name
                          )}
                        </TableCell>
                        <TableCell>
                          {editingFeeId === fee.id ? (
                            <Select
                              value={editFormData.type}
                              onValueChange={(value: "percentage" | "fixed") => handleEditFormChange("type", value)}
                            >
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
                            <Input
                              type="number"
                              value={editFormData.value?.toString() || ""}
                              onChange={(e) => handleEditFormChange("value", Number.parseFloat(e.target.value))}
                              className="w-full"
                            />
                          ) : fee.type === "percentage" ? (
                            `${fee.value}%`
                          ) : (
                            `TND ${fee.value.toFixed(2)}`
                          )}
                        </TableCell>
                        <TableCell>
                          {editingFeeId === fee.id ? (
                            <Select
                              value={editFormData.appliesTo}
                              onValueChange={(value) => handleEditFormChange("appliesTo", value)}
                            >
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
                              disabled={isLoading}
                            />
                            <span className={fee.active ? "text-green-600" : "text-red-600"}>
                              {fee.active ? "Active" : "Inactive"}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {editingFeeId === fee.id ? (
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleSaveEdit(fee.id)}
                                disabled={isLoading}
                              >
                                <Save className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setEditingFeeId(null)}
                                disabled={isLoading}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleEditFee(fee)}
                                disabled={isLoading}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>

                            </div>
                          )}
                        </TableCell>

                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>


    </div>
  )
}

