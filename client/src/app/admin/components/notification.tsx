"use client"

import * as React from "react"
import { Bell, Check, Info, Send, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"

// Sample notification templates
const notificationTemplates = [
  {
    id: "1",
    name: "System Maintenance",
    content: "Our system will be undergoing maintenance on {date} from {time}. Please plan accordingly.",
  },
  {
    id: "2",
    name: "New Feature Announcement",
    content: "We're excited to announce our new {feature} is now available! Try it today.",
  },
  {
    id: "3",
    name: "Security Alert",
    content:
      "We've detected unusual activity on your account. Please verify your recent transactions and contact support if needed.",
  },
  {
    id: "4",
    name: "Payment Reminder",
    content: "This is a friendly reminder that your payment of ${amount} is due on {date}.",
  },
]

// Sample user groups
const userGroups = [
  { id: "1", name: "All Users", count: 2845 },
  { id: "2", name: "Premium Users", count: 756 },
  { id: "3", name: "New Users (Last 30 Days)", count: 412 },
  { id: "4", name: "Inactive Users (90+ Days)", count: 328 },
]

// Sample sent notifications
const sentNotifications = [
  {
    id: "1",
    title: "System Maintenance Notice",
    content:
      "Our system will be undergoing maintenance on April 15, 2023 from 2:00 AM to 4:00 AM UTC. Please plan accordingly.",
    recipients: "All Users",
    sentAt: "2023-04-10T14:30:00Z",
    readCount: 1245,
    totalCount: 2845,
  },
  {
    id: "2",
    title: "New Feature: Instant Transfers",
    content: "We're excited to announce our new Instant Transfers feature is now available! Try it today.",
    recipients: "Premium Users",
    sentAt: "2023-04-05T09:15:00Z",
    readCount: 532,
    totalCount: 756,
  },
  {
    id: "3",
    title: "Security Alert: Password Reset Required",
    content: "For enhanced security, we require all users to reset their passwords within the next 7 days.",
    recipients: "All Users",
    sentAt: "2023-04-01T11:45:00Z",
    readCount: 2100,
    totalCount: 2845,
  },
]

export default function NotificationManager() {
  const [selectedTemplate, setSelectedTemplate] = React.useState("")
  const [notificationTitle, setNotificationTitle] = React.useState("")
  const [notificationContent, setNotificationContent] = React.useState("")
  const [selectedRecipientType, setSelectedRecipientType] = React.useState("group")
  const [selectedGroup, setSelectedGroup] = React.useState("")
  const [userEmail, setUserEmail] = React.useState("")
  const [showPreview, setShowPreview] = React.useState(false)
  const [selectedUsers, setSelectedUsers] = React.useState<string[]>([])

  // Handle template selection
  React.useEffect(() => {
    if (selectedTemplate) {
      const template = notificationTemplates.find((t) => t.id === selectedTemplate)
      if (template) {
        setNotificationTitle(template.name)
        setNotificationContent(template.content)
      }
    }
  }, [selectedTemplate])

  const handleSendNotification = () => {
    // In a real implementation, this would call an API endpoint
    console.log("Sending notification:", {
      title: notificationTitle,
      content: notificationContent,
      recipientType: selectedRecipientType,
      recipientGroup: selectedGroup,
      recipientEmail: userEmail,
      selectedUsers,
    })

    // Reset form
    setNotificationTitle("")
    setNotificationContent("")
    setSelectedTemplate("")
    setSelectedGroup("")
    setUserEmail("")
    setSelectedUsers([])
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Notification Manager</h1>
      </div>

      <Tabs defaultValue="create">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="create">Create Notification</TabsTrigger>
          <TabsTrigger value="sent">Sent Notifications</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Create New Notification</CardTitle>
              <CardDescription>Send notifications to users of your platform</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="template">Use Template (Optional)</Label>
                <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a template" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    {notificationTemplates.map((template) => (
                      <SelectItem key={template.id} value={template.id}>
                        {template.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Notification Title</Label>
                <Input
                  id="title"
                  value={notificationTitle}
                  onChange={(e) => setNotificationTitle(e.target.value)}
                  placeholder="Enter notification title"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Notification Content</Label>
                <Textarea
                  id="content"
                  value={notificationContent}
                  onChange={(e) => setNotificationContent(e.target.value)}
                  placeholder="Enter notification content"
                  rows={5}
                />
                <p className="text-sm text-muted-foreground">Use {"{placeholder}"} syntax for dynamic content</p>
              </div>

              <div className="space-y-4">
                <Label>Recipients</Label>
                <div className="flex flex-col space-y-2">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="group"
                      name="recipientType"
                      value="group"
                      checked={selectedRecipientType === "group"}
                      onChange={() => setSelectedRecipientType("group")}
                    />
                    <Label htmlFor="group" className="cursor-pointer">
                      User Group
                    </Label>
                  </div>

                  {selectedRecipientType === "group" && (
                    <div className="ml-6 space-y-2">
                      <Select value={selectedGroup} onValueChange={setSelectedGroup}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a user group" />
                        </SelectTrigger>
                        <SelectContent>
                          {userGroups.map((group) => (
                            <SelectItem key={group.id} value={group.id}>
                              {group.name} ({group.count} users)
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="individual"
                      name="recipientType"
                      value="individual"
                      checked={selectedRecipientType === "individual"}
                      onChange={() => setSelectedRecipientType("individual")}
                    />
                    <Label htmlFor="individual" className="cursor-pointer">
                      Individual User
                    </Label>
                  </div>

                  {selectedRecipientType === "individual" && (
                    <div className="ml-6 space-y-2">
                      <Input
                        placeholder="Enter user email"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                      />
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="multiple"
                      name="recipientType"
                      value="multiple"
                      checked={selectedRecipientType === "multiple"}
                      onChange={() => setSelectedRecipientType("multiple")}
                    />
                    <Label htmlFor="multiple" className="cursor-pointer">
                      Select Multiple Users
                    </Label>
                  </div>

                  {selectedRecipientType === "multiple" && (
                    <div className="ml-6 space-y-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline">
                            <Users className="mr-2 h-4 w-4" />
                            Select Users ({selectedUsers.length} selected)
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl">
                          <DialogHeader>
                            <DialogTitle>Select Users</DialogTitle>
                            <DialogDescription>Choose the users who will receive this notification</DialogDescription>
                          </DialogHeader>
                          <div className="max-h-96 overflow-y-auto">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead className="w-12">Select</TableHead>
                                  <TableHead>Name</TableHead>
                                  <TableHead>Email</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {/* Sample users - would be populated from API */}
                                {[1, 2, 3, 4, 5].map((id) => (
                                  <TableRow key={id}>
                                    <TableCell>
                                      <Checkbox
                                        checked={selectedUsers.includes(id.toString())}
                                        onCheckedChange={(checked) => {
                                          if (checked) {
                                            setSelectedUsers([...selectedUsers, id.toString()])
                                          } else {
                                            setSelectedUsers(selectedUsers.filter((u) => u !== id.toString()))
                                          }
                                        }}
                                      />
                                    </TableCell>
                                    <TableCell>User {id}</TableCell>
                                    <TableCell>user{id}@example.com</TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                          <DialogFooter>
                            <Button type="submit">Save Selection</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={() => setShowPreview(true)}>
                <Info className="mr-2 h-4 w-4" />
                Preview
              </Button>
              <Button onClick={handleSendNotification}>
                <Send className="mr-2 h-4 w-4" />
                Send Notification
              </Button>
            </CardFooter>
          </Card>

          {/* Preview Dialog */}
          <Dialog open={showPreview} onOpenChange={setShowPreview}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Notification Preview</DialogTitle>
                <DialogDescription>This is how your notification will appear to users</DialogDescription>
              </DialogHeader>
              <div className="border rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">{notificationTitle || "Notification Title"}</h3>
                </div>
                <p className="text-sm">{notificationContent || "Notification content will appear here."}</p>
                <div className="text-xs text-muted-foreground">Just now</div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowPreview(false)}>
                  Close
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>

        <TabsContent value="sent" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Sent Notifications</CardTitle>
              <CardDescription>View and manage previously sent notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Sent Date</TableHead>
                    <TableHead>Read Rate</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sentNotifications.map((notification) => (
                    <TableRow key={notification.id}>
                      <TableCell className="font-medium">{notification.title}</TableCell>
                      <TableCell>{notification.recipients}</TableCell>
                      <TableCell>{new Date(notification.sentAt).toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-full max-w-24 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary"
                              style={{ width: `${(notification.readCount / notification.totalCount) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs">
                            {Math.round((notification.readCount / notification.totalCount) * 100)}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Templates</CardTitle>
              <CardDescription>Manage reusable notification templates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button>
                  <Check className="mr-2 h-4 w-4" />
                  Create Template
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Template Name</TableHead>
                    <TableHead>Content Preview</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {notificationTemplates.map((template) => (
                    <TableRow key={template.id}>
                      <TableCell className="font-medium">{template.name}</TableCell>
                      <TableCell className="max-w-md truncate">{template.content}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm">
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

