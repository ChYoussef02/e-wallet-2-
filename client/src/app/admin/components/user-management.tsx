"use client";

import * as React from "react";
import { MoreHorizontal, Search, Trash, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "react-toastify";  // Import toast

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedUser, setSelectedUser] = React.useState<any | null>(null);
  const [showUserDetails, setShowUserDetails] = React.useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);
  const [users, setUsers] = React.useState<any[]>([]);
  const [totalUsers, setTotalUsers] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const usersPerPage = 10;

  // Fetch users from the backend
  const fetchUsers = async (page: number) => {
    try {
      const response = await fetch(`http://localhost:5000/auth/users?page=${page}&limit=${usersPerPage}`);
      const data = await response.json();
      setUsers(data.users); console.log(data.users)
      setTotalUsers(data.totalCount);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleFreezeUnfreeze = async (action: "freeze" | "unfreeze", userId: number) => {
    try {
      const response = await fetch(`http://localhost:5000/auth/${action}/${userId}`, {
        method: 'PATCH',
      });
      const result = await response.json();
      if (response.ok) {
        toast.success(`User ${action === "freeze" ? "frozen" : "unfrozen"} successfully!`);
        fetchUsers(page);
      } else {
        toast.error(result.error || "Something went wrong!");
      }
    } catch (error) {
      toast.error("Error freezing/unfreezing user");
      console.error('Error freezing/unfreezing user:', error);
    }
  };

  const handleDeleteUser = async (userId: number) => {
    try {
      const response = await fetch(`http://localhost:5000/auth/users/${userId}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      if (response.ok) {
        toast.success("User deleted successfully!");
        setShowDeleteDialog(false);
        fetchUsers(page);
      } else {
        toast.error(result.error || "Something went wrong!");
      }
    } catch (error) {
      toast.error("Error deleting user");
      console.error('Error deleting user:', error);
    }
  };

  React.useEffect(() => {
    fetchUsers(page);
  }, [page]);

  const filteredUsers = users.filter(
    (user) =>
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phoneNumber.includes(searchTerm)
  );

  const handlePaginationChange = (pageNumber: number) => {
    setPage(pageNumber);
  };

  const paginatedUsers = filteredUsers.slice((page - 1) * usersPerPage, page * usersPerPage);
  console.log("paginated users",paginatedUsers)

  return (
    <div className="p-6 w-full max-w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">User Management</h1>
        <Button>
          <UserCog className="mr-2 h-4 w-4" />
          Add New User
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
          <CardDescription>Manage user accounts and permissions</CardDescription>
          <div className="flex items-center gap-2 mt-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name, email, or phone..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
              {paginatedUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.fullName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.phoneNumber}</TableCell>
                  <TableCell className="text-right">
                    ${user.walletBalance && !isNaN(user.walletBalance) ? user.walletBalance.toFixed(2) : "N/A"}
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.isFrozen  ? "default" : "destructive"}>
                      {user.isFrozen ? "Frozen" : "Active"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {/* Freeze Button */}
                      <Button
                        variant="outline"
                        onClick={() => handleFreezeUnfreeze(user.isFrozen  ? "unfreeze" : "freeze", user.id)}
                        className="bg-yellow-500 text-white hover:bg-yellow-600 px-4 py-2 rounded"
                      >
                        {user.isFrozen ? "Unfreeze" : "Freeze"}
                      </Button>

                      {/* Delete Button */}
                      <Button
                        variant="outline"
                        onClick={() => handleDeleteUser(user.id)}
                        className="bg-red-500 text-white hover:bg-red-600 px-4 py-2 rounded"
                      >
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

      {/* User Details Dialog */}
      <Dialog open={showUserDetails} onOpenChange={setShowUserDetails}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
            <DialogDescription>Detailed information about {selectedUser?.fullName}</DialogDescription>
          </DialogHeader>

          {selectedUser && (
            <Tabs defaultValue="details">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">User Details</TabsTrigger>
                <TabsTrigger value="wallet">Wallet Info</TabsTrigger>
                <TabsTrigger value="transactions">Transactions</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Full Name</Label>
                    <div className="font-medium">{selectedUser.fullName}</div>
                  </div>
                  <div>
                    <Label>Email</Label>
                    <div className="font-medium">{selectedUser.email}</div>
                  </div>
                  <div>
                    <Label>Phone Number</Label>
                    <div className="font-medium">{selectedUser.phoneNumber}</div>
                  </div>
                  <div>
                    <Label>Status</Label>
                    <div>
                      <Badge variant={selectedUser.status === "active" ? "default" : "destructive"}>
                        {selectedUser.status === "active" ? "Active" : "Frozen"}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <Label>Last Login</Label>
                    <div className="font-medium">{new Date(selectedUser.lastLogin).toLocaleString()}</div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="wallet" className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Wallet Balance</Label>
                    <div className="text-2xl font-bold">${selectedUser.walletBalance.toFixed(2)}</div>
                  </div>
                  <div>
                    <Label>Transaction Count</Label>
                    <div className="font-medium">{selectedUser.transactionCount} transactions</div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="transactions" className="pt-4">
                <div className="text-center">No transactions available yet.</div>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
