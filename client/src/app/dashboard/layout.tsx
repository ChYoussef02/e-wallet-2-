"use client"
import { useRouter } from "next/navigation";
import Sidebar from "../components/dashboard/Sidebar";
import { useEffect, useState } from "react";

export default  function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("No token found. Please log in again.");
      router.push("/auth/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (isAuthenticated === null) {
    return null; // Avoid rendering anything while checking authentication
  }



  return (
    <main className="flex h-screen w-full font-inter bg-[#f2f4f7]">
      {/* Sidebar always present */}
      <Sidebar  />

      {/* Main content area */}
      <div className="flex flex-col flex-1 p-6">


        {/* Page content */}
        {children}
      </div>
    </main>
  );
}
