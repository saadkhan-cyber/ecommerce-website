"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Minus, Plus, Boxes } from "lucide-react";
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
import { useCatalogStore, formatCurrency } from "@/lib/catalog";
import type { InventoryItem } from "@/types";

function stockStatus(quantity: number, threshold: number) {
  if (quantity <= 0) {
    return {
      label: "Out of Stock",
      className: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200",
    };
  }
  if (quantity <= threshold) {
    return {
      label: "Low Stock",
      className:
        "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-200",
    };
  }
  return {
    label: "In Stock",
    className:
      "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200",
  };
}

export function InventoryPanel() {
  const products = useCatalogStore((s) => s.products);
  const inventory = useCatalogStore((s) => s.inventory);
  const categories = useCatalogStore((s) => s.categories);
  const setInventoryQuantity = useCatalogStore((s) => s.setInventoryQuantity);
  const setLowStockThreshold = useCatalogStore((s) => s.setLowStockThreshold);

  const [search, setSearch] = useState("");

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products
      .filter((p) => !q || p.name.toLowerCase().includes(q))
      .map((product) => {
        const inv =
          inventory.find((i) => i.productId === product.id) ??
          ({ quantity: 0, lowStockThreshold: 5 } as InventoryItem);
        return { product, inv };
      });
  }, [inventory, products, search]);

  const totalUnits = rows.reduce((sum, { inv }) => sum + inv.quantity, 0);

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <CardTitle>Inventory</CardTitle>
          <CardDescription>
            {products.length} products · {totalUnits} units tracked
          </CardDescription>
        </div>
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="max-w-xs"
        />
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto -mx-4 px-4">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b">
                <th className="pb-2 pr-4 font-medium">Product</th>
                <th className="pb-2 pr-4 font-medium">Price</th>
                <th className="pb-2 pr-4 font-medium">Quantity</th>
                <th className="pb-2 pr-4 font-medium">Low-Stock Alert At</th>
                <th className="pb-2 pr-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ product, inv }) => {
                const status = stockStatus(inv.quantity, inv.lowStockThreshold);
                return (
                  <tr key={product.id} className="border-b last:border-0">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative h-10 w-10 rounded-lg overflow-hidden bg-muted shrink-0">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium line-clamp-1">{product.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">
                            {categories.find((c) => c.id === product.category)?.name ??
                              product.category}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 font-medium">
                      {formatCurrency(product.price)}
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="icon-xs"
                          onClick={() =>
                            setInventoryQuantity(product.id, inv.quantity - 5)
                          }
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <Input
                          type="number"
                          min={0}
                          value={inv.quantity}
                          onChange={(e) =>
                            setInventoryQuantity(
                              product.id,
                              Number(e.target.value)
                            )
                          }
                          className="w-20 text-center"
                        />
                        <Button
                          variant="outline"
                          size="icon-xs"
                          onClick={() =>
                            setInventoryQuantity(product.id, inv.quantity + 5)
                          }
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <Input
                        type="number"
                        min={1}
                        value={inv.lowStockThreshold}
                        onChange={(e) =>
                          setLowStockThreshold(
                            product.id,
                            Number(e.target.value) || 1
                          )
                        }
                        className="w-20 text-center"
                      />
                    </td>
                    <td className="py-3 pr-4">
                      <Badge className={status.className}>{status.label}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {products.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
            <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center">
              <Boxes className="h-7 w-7 text-muted-foreground" />
            </div>
            <p className="font-medium">No inventory</p>
            <p className="text-sm text-muted-foreground">
              Add products to start tracking stock.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}