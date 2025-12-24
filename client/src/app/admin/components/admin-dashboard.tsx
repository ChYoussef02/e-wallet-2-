"use client"
import { Bell } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Chart, ChartContainer, ChartLegend, ChartLegendItem } from "@/components/ui/chart"
import React, { useEffect, useState } from 'react';

import {
  AreaChart,
  Area,
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { jwtDecode } from "jwt-decode"
import Link from "next/link"

// Sample data for charts
const transactionData = [
  { name: "Jan", amount: 4000 },
  { name: "Feb", amount: 3000 },
  { name: "Mar", amount: 5000 },
  { name: "Apr", amount: 4500 },
  { name: "May", amount: 6000 },
  { name: "Jun", amount: 5500 },
  { name: "Jul", amount: 7000 },
]

const feeData = [
  { name: "Jan", amount: 400 },
  { name: "Feb", amount: 300 },
  { name: "Mar", amount: 500 },
  { name: "Apr", amount: 450 },
  { name: "May", amount: 600 },
  { name: "Jun", amount: 550 },
  { name: "Jul", amount: 700 },
]

const userGrowthData = [
  { name: "Jan", users: 1200 },
  { name: "Feb", users: 1400 },
  { name: "Mar", users: 1600 },
  { name: "Apr", users: 1900 },
  { name: "May", users: 2200 },
  { name: "Jun", users: 2500 },
  { name: "Jul", users: 2800 },
]

const transactionTypeData = [
  { name: "Deposits", value: 45 },
  { name: "Withdrawals", value: 30 },
  { name: "Transfers", value: 25 },
]

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"]

export default function AdminDashboard() {

  const [totalBalance, setTotalBalance] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [transactionVolume, setTransactionVolume] = useState(0);
  const [totalFees, setTotalFees] = useState(0);
  const [notificationsCount, setNotificationsCount] = useState<number>(0);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isBoxVisible, setIsBoxVisible] = useState<boolean>(false);

  interface Notification {
    message: string;
    createdAt: string;
    isRead: boolean;
  }
  const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No token found');
    }
        const decodedToken: any = jwtDecode(token);
        const userId = decodedToken?.id;


  useEffect(() => {

    if (!userId) return;

      fetchNotifications(userId);

  if (!userId) return; // Prevent running if userId is undefined

    // Establish SSE connection
    const eventSource = new EventSource(`http://localhost:5000/notifications/stream/${userId}`);
    console.log(eventSource)

    eventSource.onmessage = (event) => {
      const newNotification = JSON.parse(event.data); console.log(event.data);
      console.log("the new notification", newNotification);

      // Update state with the new notification
      setNotifications((prev) => {
        console.log("Previous notifications:", prev);
        return [newNotification, ...prev]; // Prepend the new notification
      });
      setNotificationsCount((prev) => prev + 1);
    };

    eventSource.onerror = () => {
      console.error("Error with SSE connection.");
      eventSource.close(); // Close connection on error
    };

    return () => {
      eventSource.close(); // Cleanup SSE connection when component unmounts
    };
  }, [userId]);


  useEffect(() => {


    const fetchData = async () => {


      try {





        const balanceRes = await fetch("http://localhost:5000/wallet/total-balance", {
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });
        const balanceData = await balanceRes.json();
        console.log("balance total",balanceData)
        setTotalBalance(balanceData);

        const feesRes = await fetch("http://localhost:5000/wallet/total-fees", {
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });
        const feesData = await feesRes.json();
        setTotalFees(feesData);

        const usersRes = await fetch("http://localhost:5000/auth/user-count", {
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });
        const usersData = await usersRes.json();
        setTotalUsers(usersData);
        console.log( "this is total users :",usersData)

        const volumeRes = await fetch("http://localhost:5000/wallet/transaction-volume", {
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });
        const volumeData = await volumeRes.json();
        setTransactionVolume(volumeData);
      } catch (error) {
        console.error("Error fetching admin data:", error);
      }
    };

    fetchData();

  }, []);


  async function fetchNotifications(userId: number) {
    try {
      const response = await fetch(`http://localhost:5000/notifications/${userId}`);
      if (!response.ok) throw new Error("Failed to fetch notifications");
      const data: Notification[] = await response.json();
      setNotifications(data);
      setNotificationsCount(data.filter((notification) => !notification.isRead).length);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  }
  const markAllAsRead = async () => {
    try {
      const response = await fetch("http://localhost:5000/notifications/mark-as-read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });

      if (response.ok) {
        setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
        setNotificationsCount(0);
      }
    } catch (error) {
      console.error("Error marking notifications as read:", error);
    }
  };

  const toggleNotificationBox = () => {
    setIsBoxVisible((prev) => !prev);
    if (!isBoxVisible) {
      markAllAsRead();
    }
  };
  return (
    <div className="flex-1 overflow-auto bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-6">
      <div className="ml-auto flex items-center gap-4 relative">
  <Button variant="outline" size="icon" onClick={toggleNotificationBox}>
    <Bell className="h-5 w-5 text-gray-700 hover:text-blue-500 cursor-pointer" />
    {notificationsCount > 0 && (
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
        {notificationsCount}
      </span>
    )}
  </Button>

  {isBoxVisible && (
    <div className="absolute right-0 top-12 w-64 bg-white border shadow-lg rounded-lg p-3 z-50">
      <h3 className="font-semibold text-lg">Notifications</h3>
      <div className="space-y-2 mt-2 max-h-60 overflow-y-auto">
        {notifications.length > 0 ? (
          notifications.map((notification, index) => (
            <div key={index} className="border-b py-2">
              <p
                className={`text-sm ${
                  notification.isRead
                    ? "text-gray-500"
                    : "text-gray-800 font-medium"
                }`}
              >
                {notification.message}
              </p>
              <span className="text-xs text-gray-500">
                {new Date(notification.createdAt).toLocaleString()}
              </span>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">No notifications</p>
        )}
      </div>
    </div>
  )}

  <span className="font-medium">Admin User</span>
</div>

      </header>
      <main className="grid gap-6 p-6 w-full">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>

        </div>

        {/* Financial Overview Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Balance</CardTitle>
            </CardHeader>
            <CardContent>
  <div className="text-2xl font-bold">
  {totalBalance !== null ? `TND ${totalBalance}` : "Loading..."}

  </div>
  <p className="text-xs text-muted-foreground">+2.5% from last month</p>
</CardContent>

          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalUsers}</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Transaction Volume</CardTitle>
            </CardHeader>
            <CardContent>
  <div className="text-2xl font-bold">
    {transactionVolume !== null ? `TND ${transactionVolume}` : "Loading..."}
  </div>
  <p className="text-xs text-muted-foreground">+5.2% from last month</p>
</CardContent>

          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Fees Generated</CardTitle>
            </CardHeader>
            <CardContent>
  <div className="text-2xl font-bold">
    {totalFees !== null ? `TND ${totalFees}` : "Loading..."}
  </div>
  <p className="text-xs text-muted-foreground">+4.8% from last month</p>
</CardContent>

          </Card>
        </div>

        {/* Analytics Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Transaction Volume</CardTitle>
              <CardDescription>Monthly transaction volume over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ChartContainer className="h-full w-full">
                  <Chart className="h-full w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={transactionData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip
                          content={(props) => {
                            if (!props.active || !props.payload) return null
                            return (
                              <div className="rounded-lg border bg-background p-2 shadow-sm">
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="flex flex-col">
                                    <span className="text-[0.70rem] uppercase text-muted-foreground">
                                      {props.label}
                                    </span>
                                    <span className="font-bold text-foreground">{props.payload[0]?.value}</span>
                                  </div>
                                </div>
                              </div>
                            )
                          }}
                        />
                        <Area type="monotone" dataKey="amount" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </Chart>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Fee Revenue</CardTitle>
              <CardDescription>Monthly fee revenue over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ChartContainer className="h-full w-full">
                  <Chart className="h-full w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsBarChart
                        data={feeData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip
                          content={(props) => {
                            if (!props.active || !props.payload) return null
                            return (
                              <div className="rounded-lg border bg-background p-2 shadow-sm">
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="flex flex-col">
                                    <span className="text-[0.70rem] uppercase text-muted-foreground">
                                      {props.label}
                                    </span>
                                    <span className="font-bold text-foreground">{props.payload[0]?.value}</span>
                                  </div>
                                </div>
                              </div>
                            )
                          }}
                        />
                        <Bar dataKey="amount" fill="#3b82f6" />
                      </RechartsBarChart>
                    </ResponsiveContainer>
                  </Chart>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>User Growth</CardTitle>
              <CardDescription>Monthly user growth over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ChartContainer className="h-full w-full">
                  <Chart className="h-full w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={userGrowthData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip
                          content={(props) => {
                            if (!props.active || !props.payload) return null
                            return (
                              <div className="rounded-lg border bg-background p-2 shadow-sm">
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="flex flex-col">
                                    <span className="text-[0.70rem] uppercase text-muted-foreground">
                                      {props.label}
                                    </span>
                                    <span className="font-bold text-foreground">{props.payload[0]?.value}</span>
                                  </div>
                                </div>
                              </div>
                            )
                          }}
                        />
                        <Area type="monotone" dataKey="users" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </Chart>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Transaction Types</CardTitle>
              <CardDescription>Distribution of transaction types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ChartContainer className="h-full w-full">
                  <Chart className="h-full w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={transactionTypeData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {transactionTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </Chart>
                  <ChartLegend className="mt-4 justify-center">
                    {transactionTypeData.map((entry, index) => (
                      <ChartLegendItem
                        key={`legend-${index}`}
                        color={COLORS[index % COLORS.length]}
                        name={entry.name}
                      />
                    ))}
                  </ChartLegend>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

