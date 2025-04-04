"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  SearchIcon,
  CreditCardIcon,
  HomeIcon,
  BanknoteIcon,
  ClockIcon,
  LinkIcon,
  LogOutIcon,
} from "lucide-react";

const navLinks = [
  { href: "/dashboard/main", label: "Home", icon: HomeIcon },
  { href: "/dashboard/payment-transfer", label: "Payment Transfer", icon: BanknoteIcon },
  { href: "/dashboard/transactions", label: "Transaction History", icon: ClockIcon },
  { href: "/dashboard/connect-bank", label: "Connect Bank", icon: LinkIcon },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("token");


    router.push("/");
  };

  return (
    <aside className="w-64 bg-white p-4 flex flex-col border-r shadow-md min-h-screen">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-6">
        <CreditCardIcon className="h-6 w-6 text-[#0179fe]" />
        <h1 className="font-bold text-xl">E-Wallet</h1>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <SearchIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
        <Input placeholder="Search" className="pl-9" />
      </div>

      {/* Navigation Links */}
      <nav className="space-y-1">
        {navLinks.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link key={href} href={href} passHref>
              <Button
                variant="ghost"
                className={`w-full justify-start gap-3 px-4 py-2 transition-all duration-200 rounded-lg
                  ${isActive ? "bg-[#e9f2ff] text-[#0179fe]" : "text-gray-600 hover:bg-gray-100 hover:text-[#0179fe]"}`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <Button
        variant="ghost"
        className="w-full justify-start gap-3 px-4 py-2 mt-auto text-gray-600 hover:bg-gray-100 hover:text-[#0179fe]"
        onClick={handleLogout}
      >
        <LogOutIcon className="h-5 w-5" />
        Log Out
      </Button>
    </aside>
  );
}
