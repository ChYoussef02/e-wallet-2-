"use client";

import * as React from "react";
import { Search, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "react-toastify";
import { useEffect } from "react";
import CustomModal from "../users/customModal";

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [users, setUsers] = React.useState<any[]>([]);
  const [totalUsers, setTotalUsers] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const usersPerPage = 10;

  const [selectedUser, setSelectedUser] = React.useState<any | null>(null);
  const [withdrawAmount, setWithdrawAmount] = React.useState("");
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = React.useState(false);

  const fetchUsers = async (page: number, search: string = "") => {
    try {
      const response = await fetch(
        `http://localhost:5000/auth/users?page=${page}&limit=${usersPerPage}&search=${encodeURIComponent(
          search
        )}`
      );
      const data = await response.json();
      setUsers(data.users);
      setTotalUsers(data.totalCount);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleFreezeUnfreeze = async (
    action: "freeze" | "unfreeze",
    userId: number
  ) => {
    try {
      const response = await fetch(
        `http://localhost:5000/auth/${action}/${userId}`,
        {
          method: "PATCH",
        }
      );
      const result = await response.json();
      if (response.ok) {
        toast.success(
          `User ${action === "freeze" ? "frozen" : "unfrozen"} successfully!`
        );
        fetchUsers(page, searchTerm);
      } else {
        toast.error(result.error || "Something went wrong!");
      }
    } catch (error) {
      toast.error("Error freezing/unfreezing user");
      console.error("Error freezing/unfreezing user:", error);
    }
  };

  const handleDeleteUser = async (userId: number) => {
    try {
      const response = await fetch(
        `http://localhost:5000/auth/users/${userId}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();
      if (response.ok) {
        toast.success("User deleted successfully!");
        fetchUsers(page, searchTerm);
      } else {
        toast.error(result.error || "Something went wrong!");
      }
    } catch (error) {
      toast.error("Error deleting user");
      console.error("Error deleting user:", error);
    }
  };

  const handleWithdraw = async () => {
    if (!selectedUser || !withdrawAmount) return;

    try {
      const response = await fetch(
        `http://localhost:5000/wallet/withdraw`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: selectedUser.id,
            amount: parseFloat(withdrawAmount),
          }),
        }
      );

      const result = await response.json();
      if (response.ok) {
        toast.success("Withdrawal successful!");
        fetchUsers(page, searchTerm);
        setIsWithdrawModalOpen(false);
        setWithdrawAmount("");
      } else {
        toast.error(result.message || "Withdrawal failed.");
      }
    } catch (err) {
      toast.error("Server error while withdrawing.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers(page, searchTerm);
  }, [page, searchTerm]);

  const handlePaginationChange = (pageNumber: number) => {
    setPage(pageNumber);
  };

  const totalPages = Math.ceil(totalUsers / usersPerPage);

  return (
    <div className="p-6 w-full max-w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">User Management</h1>

      </div>

      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
          <CardDescription>
            Manage user accounts and permissions
          </CardDescription>
          <div className="flex items-center gap-2 mt-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name, email, or phone..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead className="text-right">Wallet Balance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.length > 0 ? (
                users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">
                      {user.fullName}
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.phoneNumber}</TableCell>
                    <TableCell className="text-right">
                      ${user.walletBalance ? user.walletBalance.toFixed(2) : "N/A"}
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.isFrozen ? "default" : "destructive"}>
                        {user.isFrozen ? "Frozen" : "Active"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2 flex-wrap">
                        <Button
                          variant="outline"
                          onClick={() =>
                            handleFreezeUnfreeze(
                              user.isFrozen ? "unfreeze" : "freeze",
                              user.id
                            )
                          }
                          className="bg-yellow-500 text-white hover:bg-yellow-600 px-4 py-2 rounded"
                        >
                          {user.isFrozen ? "Unfreeze" : "Freeze"}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => handleDeleteUser(user.id)}
                          className="bg-red-500 text-white hover:bg-red-600 px-4 py-2 rounded"
                        >
                          Delete
                        </Button>
                        <Button
                          onClick={() => {
                            setSelectedUser(user);
                            setIsWithdrawModalOpen(true);
                          }}
                          className="bg-blue-500 text-white hover:bg-blue-600 px-4 py-2 rounded"
                        >
                          Withdraw
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    No users found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex justify-center items-center mt-6 space-x-2">
        <Button
          variant="outline"
          onClick={() => handlePaginationChange(page - 1)}
          disabled={page === 1}
        >
          Previous
        </Button>

        {[...Array(totalPages)].map((_, index) => {
          const pageNumber = index + 1;
          return (
            <Button
              key={index}
              variant={pageNumber === page ? "default" : "outline"}
              onClick={() => handlePaginationChange(pageNumber)}
              className="w-10 h-10 p-0"
            >
              {pageNumber}
            </Button>
          );
        })}

        <Button
          variant="outline"
          onClick={() => handlePaginationChange(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </Button>
      </div>

      {/* Withdraw Modal */}
      <CustomModal
        isOpen={isWithdrawModalOpen}
        onClose={() => setIsWithdrawModalOpen(false)}
        title="Withdraw Funds"
        description={`Withdraw funds from ${selectedUser?.fullName}'s wallet`}
      >
        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">
            Amount ($)
          </label>
          <Input
            type="number"
            placeholder="Enter amount"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
          />
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => setIsWithdrawModalOpen(false)}
          >
            Cancel
          </Button>
          <Button onClick={handleWithdraw}>Confirm Withdraw</Button>
        </div>
      </CustomModal>
    </div>
  );
}
