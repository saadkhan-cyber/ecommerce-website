"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useSyncExternalStore } from "react";
import type {
  Category,
  Customer,
  InventoryItem,
  Order,
  OrderItem,
  OrderStatus,
  Product,
} from "@/types";
import { categories as seedCategories, products as seedProducts } from "@/lib/data";

const noopSubscribe = () => () => {};

export function useIsClient() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function nextProductId(products: Product[]) {
  let max = seedProducts.reduce(
    (acc, p) => Math.max(acc, Number.parseInt(p.id, 10) || 0),
    0
  );
  for (const p of products) {
    const n = Number.parseInt(p.id, 10);
    if (!Number.isNaN(n)) max = Math.max(max, n);
  }
  return String(max + 1);
}

const seedProductById = new Map(seedProducts.map((p) => [p.id, p]));

function toOrderItem(
  product: Product,
  quantity: number,
  size?: string,
  color?: string
): OrderItem {
  return {
    productId: product.id,
    name: product.name,
    price: product.price,
    quantity,
    size,
    color,
    image: product.images[0] ?? "",
  };
}

function toOrderItemFromSpec(spec: string): OrderItem {
  const [id, qty] = spec.split(",").map((s) => s.trim());
  const product = seedProductById.get(id);
  if (!product) {
    throw new Error(`Seed product ${id} not found`);
  }
  return toOrderItem(product, Number(qty || 1));
}

const seedOrders: Order[] = [
  {
    id: "ORD-1001",
    customerId: "CUS-1001",
    customerName: "Sarah Johnson",
    customerEmail: "sarah.johnson@example.com",
    items: [toOrderItemFromSpec("1, 1"), toOrderItemFromSpec("2, 1")],
    subtotal: 499.98,
    shipping: 0,
    tax: 39.99,
    total: 539.97,
    status: "Delivered",
    date: "2025-06-18",
    address: "48 Maple Avenue, Portland, OR 97205",
  },
  {
    id: "ORD-1002",
    customerId: "CUS-1002",
    customerName: "Mike Chen",
    customerEmail: "mike.chen@example.com",
    items: [toOrderItemFromSpec("4, 1")],
    subtotal: 249.99,
    shipping: 0,
    tax: 20,
    total: 269.99,
    status: "Shipped",
    date: "2025-06-17",
    address: "221 Baker Street, Austin, TX 78704",
  },
  {
    id: "ORD-1003",
    customerId: "CUS-1003",
    customerName: "Emily Brown",
    customerEmail: "emily.brown@example.com",
    items: [toOrderItemFromSpec("5, 2"), toOrderItemFromSpec("11, 1")],
    subtotal: 159.97,
    shipping: 0,
    tax: 12.8,
    total: 172.77,
    status: "Processing",
    date: "2025-06-16",
    address: "88 Harbor Boulevard, Seattle, WA 98101",
  },
  {
    id: "ORD-1004",
    customerId: "CUS-1004",
    customerName: "Alex Wilson",
    customerEmail: "alex.wilson@example.com",
    items: [toOrderItemFromSpec("12, 2"), toOrderItemFromSpec("9, 1")],
    subtotal: 379.97,
    shipping: 0,
    tax: 30.4,
    total: 410.37,
    status: "Delivered",
    date: "2025-06-15",
    address: "15 Riverside Court, Chicago, IL 60601",
  },
  {
    id: "ORD-1005",
    customerId: "CUS-1005",
    customerName: "Lisa Wang",
    customerEmail: "lisa.wang@example.com",
    items: [toOrderItemFromSpec("6, 1")],
    subtotal: 159.99,
    shipping: 0,
    tax: 12.8,
    total: 172.79,
    status: "Pending",
    date: "2025-06-15",
    address: "77 Sunset Lane, San Diego, CA 92103",
  },
  {
    id: "ORD-1006",
    customerId: "CUS-1001",
    customerName: "Sarah Johnson",
    customerEmail: "sarah.johnson@example.com",
    items: [toOrderItemFromSpec("7, 1"), toOrderItemFromSpec("8, 1")],
    subtotal: 249.98,
    shipping: 0,
    tax: 20,
    total: 269.98,
    status: "Processing",
    date: "2025-06-14",
    address: "48 Maple Avenue, Portland, OR 97205",
  },
  {
    id: "ORD-1007",
    customerId: "CUS-1006",
    customerName: "David Kim",
    customerEmail: "david.kim@example.com",
    items: [toOrderItemFromSpec("10, 1"), toOrderItemFromSpec("3, 1")],
    subtotal: 379.98,
    shipping: 0,
    tax: 30.4,
    total: 410.38,
    status: "Shipped",
    date: "2025-06-13",
    address: "103 Oak Street, Boston, MA 02110",
  },
  {
    id: "ORD-1008",
    customerId: "CUS-1002",
    customerName: "Mike Chen",
    customerEmail: "mike.chen@example.com",
    items: [toOrderItemFromSpec("1, 1")],
    subtotal: 299.99,
    shipping: 0,
    tax: 24,
    total: 323.99,
    status: "Cancelled",
    date: "2025-06-12",
    address: "221 Baker Street, Austin, TX 78704",
  },
];

const seedCustomers: Customer[] = [
  {
    id: "CUS-1001",
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "(503) 555-0142",
    location: "Portland, OR",
    totalOrders: 2,
    totalSpent: 809.95,
    joinedAt: "2024-03-12",
    status: "active",
  },
  {
    id: "CUS-1002",
    name: "Mike Chen",
    email: "mike.chen@example.com",
    phone: "(512) 555-0177",
    location: "Austin, TX",
    totalOrders: 2,
    totalSpent: 593.98,
    joinedAt: "2024-04-02",
    status: "active",
  },
  {
    id: "CUS-1003",
    name: "Emily Brown",
    email: "emily.brown@example.com",
    phone: "(206) 555-0118",
    location: "Seattle, WA",
    totalOrders: 1,
    totalSpent: 172.77,
    joinedAt: "2024-06-19",
    status: "active",
  },
  {
    id: "CUS-1004",
    name: "Alex Wilson",
    email: "alex.wilson@example.com",
    phone: "(312) 555-0139",
    location: "Chicago, IL",
    totalOrders: 1,
    totalSpent: 410.37,
    joinedAt: "2024-08-27",
    status: "active",
  },
  {
    id: "CUS-1005",
    name: "Lisa Wang",
    email: "lisa.wang@example.com",
    phone: "(619) 555-0155",
    location: "San Diego, CA",
    totalOrders: 1,
    totalSpent: 172.79,
    joinedAt: "2025-01-09",
    status: "active",
  },
  {
    id: "CUS-1006",
    name: "David Kim",
    email: "david.kim@example.com",
    phone: "(617) 555-0120",
    location: "Boston, MA",
    totalOrders: 1,
    totalSpent: 410.38,
    joinedAt: "2025-02-14",
    status: "inactive",
  },
];

function seedInventory(): InventoryItem[] {
  return seedProducts.map((p, i) => ({
    productId: p.id,
    quantity: 12 + ((i * 7) % 40),
    lowStockThreshold: 10,
  }));
}

export const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

interface CatalogState {
  products: Product[];
  categories: Category[];
  orders: Order[];
  customers: Customer[];
  inventory: InventoryItem[];

  addProduct: (data: Omit<Product, "id">) => Product;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleProductStock: (id: string) => void;

  addCategory: (data: Omit<Category, "id">) => Category;
  updateCategory: (id: string, patch: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  addOrder: (data: {
    customerName: string;
    customerEmail: string;
    items: OrderItem[];
    subtotal: number;
    tax: number;
    address: string;
  }) => Order;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  deleteOrder: (id: string) => void;

  addCustomer: (
    data: Omit<Customer, "id" | "totalOrders" | "totalSpent">
  ) => Customer;
  updateCustomer: (id: string, patch: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;

  setInventoryQuantity: (productId: string, quantity: number) => void;
  setLowStockThreshold: (productId: string, threshold: number) => void;

  resetCatalog: () => void;
}

const seedState: Pick<
  CatalogState,
  "products" | "categories" | "orders" | "customers" | "inventory"
> = {
  products: seedProducts,
  categories: seedCategories,
  orders: seedOrders,
  customers: seedCustomers,
  inventory: seedInventory(),
};

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set, get) => ({
      ...seedState,

      addProduct: (data) => {
        const product: Product = {
          ...data,
          id: nextProductId(get().products),
          images:
            data.images.length > 0
              ? data.images
              : [
                  "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600",
                ],
        };
        set((state) => ({
          products: [product, ...state.products],
          inventory: [
            { productId: product.id, quantity: 10, lowStockThreshold: 5 },
            ...state.inventory,
          ],
        }));
        return product;
      },

      updateProduct: (id, patch) => {
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
          inventory: state.inventory.filter((inv) => inv.productId !== id),
        }));
      },

      toggleProductStock: (id) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, inStock: !p.inStock } : p
          ),
        }));
      },

      addCategory: (data) => {
        const category: Category = {
          ...data,
          id: data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        };
        set((state) => ({
          categories: state.categories.some((c) => c.id === category.id)
            ? state.categories
            : [...state.categories, category],
        }));
        return category;
      },

      updateCategory: (id, patch) => {
        set((state) => ({
          categories: state.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        }));
      },

      deleteCategory: (id) => {
        set((state) => {
          const remaining = state.categories.filter((c) => c.id !== id);
          const fallback = remaining[0]?.id ?? seedCategories[0].id;
          return {
            categories: remaining,
            products: state.products.map((p) =>
              p.category === id ? { ...p, category: fallback } : p
            ),
          };
        });
      },

      addOrder: ({ customerName, customerEmail, items, subtotal, tax, address }) => {
        const shipping = subtotal > 50 ? 0 : 9.99;
        const total = Math.round((subtotal + shipping + tax) * 100) / 100;
        const order: Order = {
          id: `ORD-${generateid()}`,
          customerId: "CUS-GUEST",
          customerName,
          customerEmail,
          items,
          subtotal,
          shipping,
          tax,
          total,
          status: "Pending",
          date: new Date().toISOString().slice(0, 10),
          address,
        };
        set((state) => {
          const existing = state.customers.find(
            (c) => c.email.toLowerCase() === customerEmail.toLowerCase()
          );
          return {
            orders: [order, ...state.orders],
            customers: existing
              ? state.customers.map((c) =>
                  c.id === existing.id
                    ? {
                        ...c,
                        totalOrders: c.totalOrders + 1,
                        totalSpent: Math.round((c.totalSpent + total) * 100) / 100,
                      }
                    : c
                )
              : [
                  ...state.customers,
                  {
                    id: `CUS-${generateid()}`,
                    name: customerName,
                    email: customerEmail,
                    location: "-",
                    totalOrders: 1,
                    totalSpent: total,
                    joinedAt: new Date().toISOString().slice(0, 10),
                    status: "active",
                  },
                ],
          };
        });
        return order;
      },

      updateOrderStatus: (id, status) => {
        set((state) => ({
          orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        }));
      },

      deleteOrder: (id) => {
        set((state) => ({
          orders: state.orders.filter((o) => o.id !== id),
        }));
      },

      addCustomer: (data) => {
        const customer: Customer = {
          ...data,
          id: `CUS-${generateid()}`,
          totalOrders: 0,
          totalSpent: 0,
        };
        set((state) => ({ customers: [customer, ...state.customers] }));
        return customer;
      },

      updateCustomer: (id, patch) => {
        set((state) => ({
          customers: state.customers.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        }));
      },

      deleteCustomer: (id) => {
        set((state) => ({
          customers: state.customers.filter((c) => c.id !== id),
        }));
      },

      setInventoryQuantity: (productId, quantity) => {
        const safe = Math.max(0, Math.floor(quantity));
        set((state) => ({
          inventory: state.inventory.map((inv) =>
            inv.productId === productId ? { ...inv, quantity: safe } : inv
          ),
          products: state.products.map((p) =>
            p.id === productId ? { ...p, inStock: safe > 0 } : p
          ),
        }));
      },

      setLowStockThreshold: (productId, threshold) => {
        const safe = Math.max(1, Math.floor(threshold));
        set((state) => ({
          inventory: state.inventory.map((inv) =>
            inv.productId === productId ? { ...inv, lowStockThreshold: safe } : inv
          ),
        }));
      },

      resetCatalog: () => set(seedState),
    }),
    {
      name: "storefront-catalog",
      version: 1,
      partialize: (state) => ({
        products: state.products,
        categories: state.categories,
        orders: state.orders,
        customers: state.customers,
        inventory: state.inventory,
      }),
    }
  )
);

function generateid() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

export const orderStatusColors: Record<OrderStatus, string> = {
  Pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  Processing:
    "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Shipped: "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200",
  Delivered:
    "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export function priceWithDiscount(product: Product) {
  return product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;
}