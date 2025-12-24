"use client"

import * as React from "react"
import { Send } from "lucide-react"
import { toast } from "react-toastify"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"






export default function NotificationManager() {
  const [notificationContent, setNotificationContent] = React.useState("")
  const [selectedRecipientType, setSelectedRecipientType] = React.useState("group")
  const [userEmail, setUserEmail] = React.useState("")



  // Function to send notification to one user
  const handleSendToUser = async () => {
    try {
      const response = await fetch("http://localhost:5000/notifications/send-to-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: userEmail,
          message: notificationContent,
        }),
      })

      if (!response.ok) throw new Error("Failed to send notification")
      const result = await response.json()

      toast.success("Notification sent to user successfully!")

      setUserEmail("")
      setNotificationContent("")
    } catch (error) {
      console.error("Error sending notification:", error)
      toast.error("Failed to send notification") // Replace alert with toast.error
    }
  }

  const handleSendToAll = async () => {
    try {
      const response = await fetch("http://localhost:5000/notifications/send-to-all", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: notificationContent,
        }),
      })

      if (!response.ok) throw new Error("Failed to send notification")
      const result = await response.json()

      toast.success("Notification sent to all users successfully!") // Replace alert with toast.success

      setNotificationContent("")
    } catch (error) {
      console.error("Error sending notification:", error)
      toast.error("Failed to send notification") // Replace alert with toast.error
    }
  }

  const handleSendNotification = () => {
    if (selectedRecipientType === "individual" && userEmail) {
      handleSendToUser()
    } else if (selectedRecipientType === "multiple") {
      handleSendToAll()
    } else {
      toast.error("Please select a valid recipient type and fill out necessary fields") // Replace alert with toast.error
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Notification Manager</h1>
      </div>

      <Tabs defaultValue="create">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="create">Create Notification</TabsTrigger>
        </TabsList>

        {/* CREATE NOTIFICATION */}
        <TabsContent value="create" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Create New Notification</CardTitle>
              <CardDescription>Send notifications to users of your platform</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
                      Send To All Users
                    </Label>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button onClick={handleSendNotification}>
                <Send className="mr-2 h-4 w-4" />
                Send Notification
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>


      </Tabs>
    </div>
  )
}
