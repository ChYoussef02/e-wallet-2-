"use client"

import * as React from "react"
import { MessageSquare, Search, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Sample support tickets
const supportTickets = [
  {
    id: "1",
    userId: "user_123",
    userName: "John Doe",
    subject: "Failed Withdrawal",
    status: "open",
    priority: "high",
    createdAt: "2023-04-01T14:30:00Z",
    lastUpdated: "2023-04-01T15:45:00Z",
    category: "transaction",
    messages: [
      {
        id: "1",
        sender: "user",
        content: "I tried to withdraw $500 but the transaction failed and the money is still not back in my account.",
        timestamp: "2023-04-01T14:30:00Z",
      },
      {
        id: "2",
        sender: "bot",
        content:
          "I understand you're having issues with a failed withdrawal. Let me check the status of your transaction.",
        timestamp: "2023-04-01T14:31:00Z",
      },
      {
        id: "3",
        sender: "user",
        content: "It's been 24 hours and I still don't see the money in my account.",
        timestamp: "2023-04-01T14:32:00Z",
      },
    ],
  },
  {
    id: "2",
    userId: "user_456",
    userName: "Jane Smith",
    subject: "Account Verification Issue",
    status: "open",
    priority: "medium",
    createdAt: "2023-04-02T09:15:00Z",
    lastUpdated: "2023-04-02T10:20:00Z",
    category: "account",
    messages: [
      {
        id: "1",
        sender: "user",
        content: "I've been trying to verify my account for the past week but keep getting an error message.",
        timestamp: "2023-04-02T09:15:00Z",
      },
      {
        id: "2",
        sender: "bot",
        content:
          "I'm sorry to hear you're having trouble with account verification. Can you please provide the error message you're seeing?",
        timestamp: "2023-04-02T09:16:00Z",
      },
    ],
  },
  {
    id: "3",
    userId: "user_789",
    userName: "Robert Johnson",
    subject: "International Transfer Fees",
    status: "open",
    priority: "low",
    createdAt: "2023-04-02T16:45:00Z",
    lastUpdated: "2023-04-02T17:30:00Z",
    category: "fees",
    messages: [
      {
        id: "1",
        sender: "user",
        content:
          "I was charged a higher fee than expected for an international transfer. Can you explain the fee structure?",
        timestamp: "2023-04-02T16:45:00Z",
      },
      {
        id: "2",
        sender: "bot",
        content:
          "I'd be happy to explain our international transfer fee structure. International transfers are subject to a percentage-based fee of 3% with a minimum of $5.00 and a maximum of $100.00.",
        timestamp: "2023-04-02T16:46:00Z",
      },
      {
        id: "3",
        sender: "user",
        content: "But I was charged $120 for a $2000 transfer. That's 6%, not 3%.",
        timestamp: "2023-04-02T16:47:00Z",
      },
    ],
  },
  {
    id: "4",
    userId: "user_101",
    userName: "Emily Davis",
    subject: "App Crashing on Login",
    status: "resolved",
    priority: "high",
    createdAt: "2023-04-03T11:20:00Z",
    lastUpdated: "2023-04-03T14:15:00Z",
    category: "technical",
    messages: [
      {
        id: "1",
        sender: "user",
        content:
          "The mobile app keeps crashing whenever I try to log in. I've tried reinstalling but it still happens.",
        timestamp: "2023-04-03T11:20:00Z",
      },
    ],
  },
  {
    id: "5",
    userId: "user_202",
    userName: "Michael Wilson",
    subject: "Refund Request",
    status: "in_progress",
    priority: "medium",
    createdAt: "2023-04-03T08:50:00Z",
    lastUpdated: "2023-04-03T13:25:00Z",
    category: "billing",
    messages: [
      {
        id: "1",
        sender: "user",
        content: "I was double-charged for a transaction on March 30th. I need a refund for the duplicate charge.",
        timestamp: "2023-04-03T08:50:00Z",
      },
    ],
  },
]

export default function CustomerSupport() {
  const [searchTerm, setSearchTerm] = React.useState("")
  const [selectedTicket, setSelectedTicket] = React.useState<(typeof supportTickets)[0] | null>(null)
  const [showTicketDetails, setShowTicketDetails] = React.useState(false)
  const [replyMessage, setReplyMessage] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState("all")

  const filteredTickets = supportTickets.filter(
    (ticket) =>
      (ticket.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.subject.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (statusFilter === "all" || ticket.status === statusFilter),
  )

  const handleViewTicket = (ticket: (typeof supportTickets)[0]) => {
    setSelectedTicket(ticket)
    setShowTicketDetails(true)
  }

  const handleSendReply = () => {
    if (!replyMessage.trim() || !selectedTicket) return

    // In a real implementation, this would call an API endpoint
    console.log("Sending reply:", { ticketId: selectedTicket.id, message: replyMessage })

    // Reset form
    setReplyMessage("")
  }

  const handleUpdateTicketStatus = (ticketId: string, newStatus: string) => {
    // In a real implementation, this would call an API endpoint
    console.log("Updating ticket status:", { ticketId, newStatus })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return <Badge variant="destructive">Open</Badge>
      case "in_progress":
        return <Badge variant="default">In Progress</Badge>
      case "resolved":
        return <Badge variant="outline">Resolved</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High</Badge>
      case "medium":
        return <Badge variant="default">Medium</Badge>
      case "low":
        return <Badge variant="outline">Low</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Customer Support</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Open Tickets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+3 from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.5 hours</div>
            <p className="text-xs text-muted-foreground">-15 min from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Resolution Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">+2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Customer Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7/5</div>
            <p className="text-xs text-muted-foreground">Based on 245 ratings</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Support Tickets</CardTitle>
          <CardDescription>Manage and respond to customer support tickets</CardDescription>
          <div className="flex items-center gap-2 mt-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search tickets..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tickets</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTickets.map((ticket) => (
                <TableRow key={ticket.id}>
                  <TableCell className="font-medium">{ticket.subject}</TableCell>
                  <TableCell>{ticket.userName}</TableCell>
                  <TableCell className="capitalize">{ticket.category}</TableCell>
                  <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                  <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                  <TableCell>{new Date(ticket.lastUpdated).toLocaleString()}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" onClick={() => handleViewTicket(ticket)}>
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Ticket Details Dialog */}
      <Dialog open={showTicketDetails} onOpenChange={setShowTicketDetails}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Ticket Details</DialogTitle>
            <DialogDescription>View and respond to customer support ticket</DialogDescription>
          </DialogHeader>

          {selectedTicket && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div>
                  <h2 className="text-xl font-bold">{selectedTicket.subject}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="capitalize">
                      {selectedTicket.category}
                    </Badge>
                    {getStatusBadge(selectedTicket.status)}
                    {getPriorityBadge(selectedTicket.priority)}
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <div className="text-sm text-muted-foreground">
                    Created: {new Date(selectedTicket.createdAt).toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Last Updated: {new Date(selectedTicket.lastUpdated).toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-md bg-muted">
                <Avatar>
                  <AvatarFallback>{selectedTicket.userName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{selectedTicket.userName}</div>
                  <div className="text-sm text-muted-foreground">User ID: {selectedTicket.userId}</div>
                </div>
                <Button variant="outline" size="sm" className="ml-auto">
                  <User className="mr-2 h-4 w-4" />
                  View User Profile
                </Button>
              </div>

              <div className="border rounded-md p-4 max-h-80 overflow-y-auto space-y-4">
                {selectedTicket.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.sender === "user" ? "bg-muted text-foreground" : "bg-primary text-primary-foreground"
                      }`}
                    >
                      <div className="text-sm">{message.content}</div>
                      <div className="text-xs mt-1 opacity-70">{new Date(message.timestamp).toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="reply">Reply to Customer</Label>
                  <Textarea
                    id="reply"
                    placeholder="Type your response here..."
                    className="mt-1"
                    rows={4}
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                  />
                </div>

                <div className="flex justify-between">
                  <Select defaultValue={selectedTicket.status}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Update Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button onClick={handleSendReply}>
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Send Reply
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

