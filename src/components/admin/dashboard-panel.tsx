"use client";

import { useMemo } from "react";
import Image from "next/image";
import {
  DollarSign,
  Package,
  ShoppingCart,
  Users,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCatalogStore, formatCurrency, orderStatusColors } from "@/lib/catalog";

export function DashboardPanel() {
  const products = useCatalogStore((s) => s.products);
  const orders = useCatalogStore((s) => s.orders);
  const customers = useCatalogStore((s) => s.customers);
  const inventory = useCatalogStore((s) => s.inventory);

  const stats = useMemo(() => {
    const revenue = orders.reduce(
      (sum, o) => (o.status === "Cancelled" ? sum : sum + o.total),
      0
    );
    const activeOrders = orders.filter(
      (o) => o.status === "Pending" || o.status === "Processing"
    ).length;
    const lowStock = products.filter(
      (p) => (inventory.find((i) => i.productId === p.id)?.quantity ?? 0) <= 5
    ).length;
    return {
      revenue,
      orderCount: orders.length,
      productCount: products.length,
      customerCount: customers.length,
      activeOrders,
      lowStock,
    };
  }, [customers.length, inventory, orders, products]);

  const recentOrders = useMemo(
    () =>
      [...orders]
        .sort((a, b) => (a.date < b.date ? 1 : -1))
        .slice(0, 6),
    [orders]
  );

  const topProducts = useMemo(() => {
    const sold: Record<string, number> = {};
    for (const order of orders) {
      if (order.status === "Cancelled") continue;
      for (const item of order.items) {
        sold[item.productId] = (sold[item.productId] ?? 0) + item.quantity;
      }
    }
    return Object.entries(sold)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([productId, quantity]) => {
        const product = products.find((p) => p.id === productId);
        return product ? { product, quantity } : null;
      })
      .filter((x): x is { product: (typeof products)[number]; quantity: number } => x !== null);
  }, [orders, products]);

  const statCards = [
    {
      title: "Total Revenue",
      value: formatCurrency(stats.revenue),
      hint: `${orders.length} orders placed`,
      icon: DollarSign,
    },
    {
      title: "Orders",
      value: String(stats.orderCount),
      hint: `${stats.activeOrders} active`,
      icon: ShoppingCart,
    },
    {
      title: "Products",
      value: String(stats.productCount),
      hint: "in catalog",
      icon: Package,
    },
    {
      title: "Customers",
      value: String(stats.customerCount),
      hint: "registered",
      icon: Users,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.hint}</p>
                </div>
                <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent orders */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest customer orders</CardDescription>
            </div>
            <Badge variant="secondary">
              {stats.activeOrders} pending
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl border"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-sm">{order.id}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {order.customerName}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={orderStatusColors[order.status]}>
                      {order.status}
                    </Badge>
                    <span className="font-medium text-sm">
                      {formatCurrency(order.total)}
                    </span>
                    <span className="text-xs text-muted-foreground hidden md:inline">
                      {order.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Alerts + top products */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                Top Sellers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topProducts.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No sales data yet.
                  </p>
                )}
                {topProducts.map(({ product, quantity }) => (
                  <div key={product.id} className="flex items-center gap-3">
                    <div className="relative h-10 w-10 rounded-lg overflow-hidden bg-muted shrink-0">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{quantity} sold</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {stats.lowStock > 0 && (
            <Card className="border-amber-500/40 ring-amber-500/20">
              <CardContent className="pt-5">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Low Stock Alert</p>
                    <p className="text-xs text-muted-foreground">
                      {stats.lowStock} products need reordering
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}