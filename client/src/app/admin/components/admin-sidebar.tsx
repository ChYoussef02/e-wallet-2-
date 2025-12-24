// app/admin/components/admin-sidebar.tsx
'use client'

import Link from 'next/link'
import { usePathname, useRouter } from "next/navigation";
import { BarChart, Bell, CreditCard, DollarSign, Home, MessageSquare, Settings, Shield, Users } from 'lucide-react'

export default function AdminSidebar() {
  const pathname = usePathname()
    const router = useRouter();

  const handleLogout = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("token");


    router.push("/");
  };
  return (
    <div className="w-64 bg-white border-r h-screen flex flex-col">
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          <DollarSign className="h-6 w-6 text-blue-500" />
          <span className="text-xl font-bold">E-Wallet Admin</span>
        </div>

      </div>

      <div className="flex-1 overflow-auto p-4">
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Dashboard</h3>
          <nav className="space-y-1">
            <Link
              href="/admin"
              className={`flex items-center gap-2 p-2 rounded-md ${
                pathname === '/admin' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Overview</span>
            </Link>
            <Link
              href="/admin/users"
              className={`flex items-center gap-2 p-2 rounded-md ${
                pathname === '/admin/users' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Users className="h-4 w-4" />
              <span>User Management</span>
            </Link>
            <Link
              href="/admin/fraud-detection"
              className={`flex items-center gap-2 p-2 rounded-md ${
                pathname === '/admin/fraud-detection' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Shield className="h-4 w-4" />
              <span>Fraud Detection</span>
            </Link>
          </nav>
        </div>

        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-2">Administration</h3>
          <nav className="space-y-1">
            <Link
              href="/admin/notifications"
              className={`flex items-center gap-2 p-2 rounded-md ${
                pathname === '/admin/notifications' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Bell className="h-4 w-4" />
              <span>Notifications</span>
            </Link>
            <Link
              href="/admin/fees"
              className={`flex items-center gap-2 p-2 rounded-md ${
                pathname === '/admin/fees' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <DollarSign className="h-4 w-4" />
              <span>Fee Management</span>
            </Link>
            {/*  <Link
              href="/admin/support"
              className={`flex items-center gap-2 p-2 rounded-md ${
                pathname === '/admin/support' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              <span>Customer Support</span>
            </Link>
            */}
          </nav>
        </div>
      </div>

      <div className="p-4 border-t">
        <button className="w-full py-2 px-4 border rounded-md text-sm hover:bg-gray-100" onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </div>
  )
}