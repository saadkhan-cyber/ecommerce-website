"use client";

import { useMemo, useState } from "react";
import { Trash2, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useCatalogStore, formatCurrency } from "@/lib/catalog";
import { ConfirmButton } from "./confirm-button";
import type { Customer } from "@/types";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function CustomersPanel() {
  const customers = useCatalogStore((s) => s.customers);
  const deleteCustomer = useCatalogStore((s) => s.deleteCustomer);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        (c.location ?? "").toLowerCase().includes(q)
    );
  }, [customers, search]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customers</CardTitle>
        <CardDescription>
          {customers.length} customers · {customers.filter((c) => c.status === "active").length} active
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email or location..."
          className="max-w-xs mb-4"
        />

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
            <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center">
              <Users className="h-7 w-7 text-muted-foreground" />
            </div>
            <p className="font-medium">No customers found</p>
            <p className="text-sm text-muted-foreground">
              Try a different search.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-4 px-4">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b">
                  <th className="pb-2 pr-4 font-medium">Customer</th>
                  <th className="pb-2 pr-4 font-medium">Location</th>
                  <th className="pb-2 pr-4 font-medium">Joined</th>
                  <th className="pb-2 pr-4 font-medium">Orders</th>
                  <th className="pb-2 pr-4 font-medium">Total Spent</th>
                  <th className="pb-2 pr-4 font-medium">Status</th>
                  <th className="pb-2 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((customer) => (
                  <CustomerRow
                    key={customer.id}
                    customer={customer}
                    onDelete={() => deleteCustomer(customer.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function CustomerRow({
  customer,
  onDelete,
}: {
  customer: Customer;
  onDelete: () => void;
}) {
  return (
    <tr className="border-b last:border-0">
      <td className="py-3 pr-4">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar className="shrink-0">
            <AvatarFallback>{initials(customer.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="font-medium line-clamp-1">{customer.name}</p>
            <p className="text-xs text-muted-foreground truncate">
              {customer.email}
            </p>
          </div>
        </div>
      </td>
      <td className="py-3 pr-4 text-muted-foreground">
        {customer.location ?? "—"}
      </td>
      <td className="py-3 pr-4 text-muted-foreground">{customer.joinedAt}</td>
      <td className="py-3 pr-4">{customer.totalOrders}</td>
      <td className="py-3 pr-4 font-medium">
        {formatCurrency(customer.totalSpent)}
      </td>
      <td className="py-3 pr-4">
        <Badge
          variant={customer.status === "active" ? "default" : "secondary"}
          className={
            customer.status === "active"
              ? ""
              : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
          }
        >
          {customer.status}
        </Badge>
      </td>
      <td className="py-3 pr-1">
        <div className="flex items-center justify-end gap-1">
          <ConfirmButton
            onConfirm={onDelete}
            confirmLabel="Remove?"
            className="hover:bg-destructive/10"
            size="icon-sm"
          >
            <Trash2 className="h-4 w-4" />
          </ConfirmButton>
        </div>
      </td>
    </tr>
  );
}