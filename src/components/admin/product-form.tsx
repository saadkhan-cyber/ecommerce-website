"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCatalogStore } from "@/lib/catalog";
import type { Product } from "@/types";

interface ProductFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product | null;
}

function toList(value: string) {
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function ProductForm({ open, onOpenChange, product }: ProductFormProps) {
  const addProduct = useCatalogStore((s) => s.addProduct);
  const updateProduct = useCatalogStore((s) => s.updateProduct);
  const categories = useCatalogStore((s) => s.categories);

  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [originalPrice, setOriginalPrice] = useState(
    product?.originalPrice ? String(product.originalPrice) : ""
  );
  const [category, setCategory] = useState(
    product?.category ?? categories[0]?.id ?? ""
  );
  const [images, setImages] = useState(product?.images.join(", ") ?? "");
  const [tags, setTags] = useState(product?.tags.join(", ") ?? "");
  const [sizes, setSizes] = useState(product?.sizes?.join(", ") ?? "");
  const [colors, setColors] = useState(product?.colors?.join(", ") ?? "");
  const [rating, setRating] = useState(product ? String(product.rating) : "");
  const [reviewCount, setReviewCount] = useState(
    product ? String(product.reviewCount) : ""
  );
  const [inStock, setInStock] = useState(product?.inStock ?? true);

  const handleSubmit = () => {
    const parsedPrice = Number(price);
    if (!name.trim() || Number.isNaN(parsedPrice) || parsedPrice < 0) return;

    const imageList = toList(images);
    const filledImages =
      imageList.length > 0
        ? imageList
        : [
            "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600",
          ];
    const sizeList = toList(sizes);
    const colorList = toList(colors);

    const data = {
      name: name.trim(),
      description: description.trim() || "No description provided.",
      price: parsedPrice,
      originalPrice: originalPrice.trim()
        ? Number(originalPrice)
        : undefined,
      images: filledImages,
      category: category || categories[0]?.id || "clothing",
      rating: Number(rating) || 0,
      reviewCount: Number(reviewCount) || 0,
      inStock,
      tags: toList(tags),
      sizes: sizeList.length > 0 ? sizeList : undefined,
      colors: colorList.length > 0 ? colorList : undefined,
    };

    if (product) {
      updateProduct(product.id, data);
    } else {
      addProduct(data);
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[88vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {product ? "Edit Product" : "Add Product"}
          </DialogTitle>
          <DialogDescription>
            {product
              ? `Editing "${product.name}". Changes are saved locally and reflected on the storefront.`
              : "Create a new product. It will appear on the storefront immediately."}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="p-name">Name</Label>
              <Input
                id="p-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Premium Product"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-category">Category</Label>
              <Select
                value={category}
                onValueChange={(value) => setCategory(value ?? "")}
              >
                <SelectTrigger id="p-category" className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="p-description">Description</Label>
            <Textarea
              id="p-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the product..."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="p-price">Price ($)</Label>
              <Input
                id="p-price"
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="99.99"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-original">Original Price (optional)</Label>
              <Input
                id="p-original"
                type="number"
                min="0"
                step="0.01"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                placeholder="129.99"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-stock">
                <span className="flex items-center gap-2">
                  Available
                  <Checkbox
                    id="p-stock"
                    checked={inStock}
                    onCheckedChange={(checked) => setInStock(Boolean(checked))}
                  />
                </span>
              </Label>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="p-rating">Rating (0-5)</Label>
              <Input
                id="p-rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                placeholder="4.5"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-reviews">Review Count</Label>
              <Input
                id="p-reviews"
                type="number"
                min="0"
                value={reviewCount}
                onChange={(e) => setReviewCount(e.target.value)}
                placeholder="24"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="p-images">Image URLs (comma separated)</Label>
            <Input
              id="p-images"
              value={images}
              onChange={(e) => setImages(e.target.value)}
              placeholder="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="p-tags">Tags</Label>
              <Input
                id="p-tags"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="premium, new, sale"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-sizes">Sizes</Label>
              <Input
                id="p-sizes"
                value={sizes}
                onChange={(e) => setSizes(e.target.value)}
                placeholder="S, M, L, XL"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-colors">Colors</Label>
              <Input
                id="p-colors"
                value={colors}
                onChange={(e) => setColors(e.target.value)}
                placeholder="Black, White"
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!name.trim()}>
            {product ? "Save Changes" : "Add Product"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}