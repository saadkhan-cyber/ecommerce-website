"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Eye, Trash2, PackageSearch } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  useCatalogStore,
  formatCurrency,
  orderStatusColors,
  ORDER_STATUSES,
} from "@/lib/catalog";
import type { Order, OrderStatus } from "@/types";
import { ConfirmButton } from "./confirm-button";

export function OrdersPanel() {
  const orders = useCatalogStore((s) => s.orders);
  const updateOrderStatus = useCatalogStore((s) => s.updateOrderStatus);
  const deleteOrder = useCatalogStore((s) => s.deleteOrder);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewOrder, setViewOrder] = useState<Order | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...orders]
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .filter((o) => {
        if (statusFilter !== "all" && o.status !== statusFilter) return false;
        if (!q) return true;
        return (
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerEmail.toLowerCase().includes(q)
        );
      });
  }, [orders, search, statusFilter]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Orders</CardTitle>
        <CardDescription>
          {orders.length} total orders · manage statuses
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3 mb-4 sm:flex-row">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order, customer or email..."
            className="sm:max-w-xs"
          />
          <Select
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value ?? "all")}
          >
            <SelectTrigger className="sm:w-44">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {ORDER_STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
            <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center">
              <PackageSearch className="h-7 w-7 text-muted-foreground" />
            </div>
            <p className="font-medium">No orders found</p>
            <p className="text-sm text-muted-foreground">
              Adjust your search or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-4 px-4">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b">
                  <th className="pb-2 pr-4 font-medium">Order</th>
                  <th className="pb-2 pr-4 font-medium">Customer</th>
                  <th className="pb-2 pr-4 font-medium">Date</th>
                  <th className="pb-2 pr-4 font-medium">Items</th>
                  <th className="pb-2 pr-4 font-medium">Total</th>
                  <th className="pb-2 pr-4 font-medium">Status</th>
                  <th className="pb-2 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <tr key={order.id} className="border-b last:border-0">
                    <td className="py-3 pr-4 font-medium">{order.id}</td>
                    <td className="py-3 pr-4">
                      <p className="font-medium line-clamp-1">{order.customerName}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {order.customerEmail}
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-muted-foreground">{order.date}</td>
                    <td className="py-3 pr-4">
                      {order.items.reduce((sum, i) => sum + i.quantity, 0)}
                    </td>
                    <td className="py-3 pr-4 font-medium">
                      {formatCurrency(order.total)}
                    </td>
                    <td className="py-3 pr-4">
                      <Select
                        value={order.status}
                        onValueChange={(value) =>
                          updateOrderStatus(order.id, (value ?? "Pending") as OrderStatus)
                        }
                      >
                        <SelectTrigger
                          size="sm"
                          className="h-7 rounded-full px-2"
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ORDER_STATUSES.map((status) => (
                            <SelectItem key={status} value={status}>
                              {status}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="py-3 pr-1">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => setViewOrder(order)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <ConfirmButton
                          onConfirm={() => deleteOrder(order.id)}
                          confirmLabel="Delete?"
                          className="hover:bg-destructive/10"
                          size="icon-sm"
                        >
                          <Trash2 className="h-4 w-4" />
                        </ConfirmButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>

      <OrderDetailDialog
        order={viewOrder}
        onClose={() => setViewOrder(null)}
        onUpdateStatus={updateOrderStatus}
      />
    </Card>
  );
}

function OrderDetailDialog({
  order,
  onClose,
  onUpdateStatus,
}: {
  order: Order | null;
  onClose: () => void;
  onUpdateStatus: (id: string, status: OrderStatus) => void;
}) {
  return (
    <Dialog open={order !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-lg max-h-[88vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Order {order?.id}</DialogTitle>
          <DialogDescription>
            {order?.customerName} · {order?.customerEmail}
          </DialogDescription>
        </DialogHeader>

        {order && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge className={orderStatusColors[order.status]}>
                {order.status}
              </Badge>
              <Select
                value={order.status}
                onValueChange={(value) =>
                  onUpdateStatus(order.id, (value ?? "Pending") as OrderStatus)
                }
              >
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ORDER_STATUSES.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-xl border p-3 text-sm space-y-1">
              <p className="text-xs text-muted-foreground">Shipping Address</p>
              <p>{order.address}</p>
              <p className="text-muted-foreground text-xs">{order.date}</p>
            </div>

            <div className="space-y-2">
              {order.items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex items-center gap-3"
                >
                  <div className="relative h-10 w-10 rounded-lg overflow-hidden bg-muted shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.quantity} × {formatCurrency(item.price)}
                      {item.size && ` · ${item.size}`}
                      {item.color && ` · ${item.color}`}
                    </p>
                  </div>
                  <p className="text-sm font-medium">
                    {formatCurrency(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <Separator />
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>
                  {order.shipping === 0 ? "Free" : formatCurrency(order.shipping)}
                </span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span>
                <span>{formatCurrency(order.tax)}</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-1">
                <span>Total</span>
                <span>{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}