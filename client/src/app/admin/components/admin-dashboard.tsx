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


  useEffect(() => {
    const fetchData = async () => {
      try {
        const balanceRes = await fetch("http://localhost:5000/wallet/total-balance");
        const balanceData = await balanceRes.json();
        setTotalBalance(balanceData);

        const feesRes = await fetch("http://localhost:5000/wallet/total-fees");
        const feesData = await feesRes.json();
        setTotalFees(feesData);

        const usersRes = await fetch("http://localhost:5000/auth/user-count");
        const usersData = await usersRes.json();
        setTotalUsers(usersData);
        console.log(usersData)

        const volumeRes = await fetch("http://localhost:5000/wallet/transaction-volume");
        const volumeData = await volumeRes.json();
        setTransactionVolume(volumeData);
      } catch (error) {
        console.error("Error fetching admin data:", error);
      }
    };

    fetchData();
  }, []);


  return (
    <div className="flex-1 overflow-auto bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-6">
        <div className="ml-auto flex items-center gap-4">
          <Button variant="outline" size="icon">
            <Bell className="h-4 w-4" />
          </Button>
          <span className="font-medium">Admin User</span>
        </div>
      </header>
      <main className="grid gap-6 p-6 w-full">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <Button>
            <Bell className="mr-2 h-4 w-4" />
            Send Notification
          </Button>
        </div>

        {/* Financial Overview Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Balance</CardTitle>
            </CardHeader>
            <CardContent>
  <div className="text-2xl font-bold">
    {totalBalance !== null ? `$${totalBalance.toFixed(2)}` : "Loading..."}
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
    {transactionVolume !== null ? `$${transactionVolume.toFixed(2)}` : "Loading..."}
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
    {totalFees !== null ? `$${totalFees.toFixed(2)}` : "Loading..."}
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

