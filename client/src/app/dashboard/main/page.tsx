"use client";
import BankAccounts from "../../components/dashboard/BankAccounts";
import Transactions from "../../components/dashboard/Transactions";
import MyBanks from "../../components/dashboard/MyBanks";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";

export default function WalletDashboard() {
  const [balance, setBalance] = useState<number>(0);
  const [notificationsCount, setNotificationsCount] = useState<number>(0);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isBoxVisible, setIsBoxVisible] = useState<boolean>(false);

  interface Notification {
    message: string;
    createdAt: string;
    isRead: boolean;
  }

  const router = useRouter();

  const token = localStorage.getItem("token");
  if (!token) {
    alert("No token found. Please log in again.");
    return;
  }

  const decodedToken: any = jwtDecode(token);
  const userId = decodedToken?.id;
  const fullName = decodedToken?.fullName;

  useEffect(() => {
    fetchNotifications(userId);
    fetchBalance(userId);

    // Establish SSE connection
    const eventSource = new EventSource(`http://localhost:5000/notifications/stream/${userId}`);

    eventSource.onmessage = (event) => {
      const newNotification: Notification = JSON.parse(event.data);
      setNotifications((prev) => [newNotification, ...prev]);
      setNotificationsCount((prev) => prev + 1);
    };

    eventSource.onerror = () => {
      console.error("Error with SSE connection.");
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, []);

  async function fetchBalance(userId: number) {
    try {
      const response = await fetch(`http://localhost:5000/wallet/balance/${userId}`);
      if (!response.ok) throw new Error("Failed to fetch balance");
      const data = await response.json();
      setBalance(data);
    } catch (error) {
      console.error("Error fetching balance:", error);
    }
  }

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
    <div className="w-full max-w-[1200px] mx-auto relative">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-[#101828]">
          Welcome, <span className="text-[#0179fe]">{fullName}</span>
        </h1>

        <div className="relative">
          <Bell className="w-6 h-6 text-gray-700 hover:text-blue-500 cursor-pointer" onClick={toggleNotificationBox} />
          {notificationsCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {notificationsCount}
            </span>
          )}

          {isBoxVisible && (
            <div className="absolute right-0 mt-2 w-64 bg-white border shadow-lg rounded-lg p-3 z-50">
              <h3 className="font-semibold text-lg">Notifications</h3>
              <div className="space-y-2 mt-2 max-h-60 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notification, index) => (
                    <div key={index} className="border-b py-2">
                      <p className={`text-sm ${notification.isRead ? "text-gray-500" : "text-gray-800 font-medium"}`}>
                        {notification.message}
                      </p>
                      <span className="text-xs text-gray-500">{new Date(notification.createdAt).toLocaleString()}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">No notifications</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-6">
        <div className="flex-1 space-y-6">
          <BankAccounts balance={balance} />
          <Transactions balance={balance} userId={userId} />
        </div>
        <div className="w-80 flex-shrink-0">
          <MyBanks fullName={fullName} />
        </div>
      </div>
    </div>
  );
}
