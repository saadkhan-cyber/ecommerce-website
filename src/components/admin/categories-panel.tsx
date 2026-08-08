"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Pencil, Trash2, Plus, Tags } from "lucide-react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCatalogStore } from "@/lib/catalog";
import { CategoryForm } from "./category-form";
import { ConfirmButton } from "./confirm-button";
import type { Category } from "@/types";

export function CategoriesPanel() {
  const categories = useCatalogStore((s) => s.categories);
  const products = useCatalogStore((s) => s.products);
  const deleteCategory = useCatalogStore((s) => s.deleteCategory);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  const productCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of products) {
      counts[p.category] = (counts[p.category] ?? 0) + 1;
    }
    return counts;
  }, [products]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Categories</h2>
          <p className="text-sm text-muted-foreground">
            Organize products into browsable collections.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          <Plus className="mr-1.5 h-4 w-4" /> Add Category
        </Button>
      </div>

      {categories.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-3">
            <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center">
              <Tags className="h-7 w-7 text-muted-foreground" />
            </div>
            <p className="font-medium">No categories</p>
            <p className="text-sm text-muted-foreground">
              Create your first category to organize products.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {categories.map((category) => (
            <Card key={category.id} className="overflow-hidden">
              <div className="relative aspect-[2/1] bg-muted">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white font-semibold">{category.name}</p>
                  <p className="text-white/70 text-xs">
                    {productCounts[category.id] ?? 0} products
                  </p>
                </div>
              </div>
              <CardContent className="flex items-center justify-between gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setEditing(category);
                    setFormOpen(true);
                  }}
                >
                  <Pencil className="mr-1 h-4 w-4" /> Edit
                </Button>
                <ConfirmButton
                  onConfirm={() => deleteCategory(category.id)}
                  confirmLabel="Delete?"
                  size="sm"
                >
                  <Trash2 className="mr-1 h-4 w-4" /> Delete
                </ConfirmButton>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <CategoryForm
        key={`${formOpen ? "open" : "closed"}:${editing?.id ?? "new"}`}
        open={formOpen}
        onOpenChange={setFormOpen}
        category={editing}
      />
    </div>
  );
}