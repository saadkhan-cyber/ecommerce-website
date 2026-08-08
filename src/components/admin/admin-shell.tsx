"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Boxes,
  Tags,
  Eye,
  RotateCcw,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCatalogStore } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { DashboardPanel } from "./dashboard-panel";
import { ProductsPanel } from "./products-panel";
import { OrdersPanel } from "./orders-panel";
import { CustomersPanel } from "./customers-panel";
import { InventoryPanel } from "./inventory-panel";
import { CategoriesPanel } from "./categories-panel";
import { ConfirmButton } from "./confirm-button";

export type AdminSection =
  | "dashboard"
  | "products"
  | "orders"
  | "customers"
  | "inventory"
  | "categories";

const sections: {
  id: AdminSection;
  label: string;
  icon: typeof LayoutDashboard;
  description: string;
}[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "Store overview and key metrics",
  },
  {
    id: "products",
    label: "Products",
    icon: Package,
    description: "Manage your product catalog",
  },
  {
    id: "orders",
    label: "Orders",
    icon: ShoppingCart,
    description: "Track and manage customer orders",
  },
  {
    id: "customers",
    label: "Customers",
    icon: Users,
    description: "View your customer base",
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: Boxes,
    description: "Control stock levels and alerts",
  },
  {
    id: "categories",
    label: "Categories",
    icon: Tags,
    description: "Organize products by collection",
  },
];

function NavButton({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: typeof LayoutDashboard;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

export function AdminShell() {
  const [active, setActive] = useState<AdminSection>("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const resetCatalog = useCatalogStore((s) => s.resetCatalog);

  const activeSection = sections.find((s) => s.id === active)!;

  const navigate = (section: AdminSection) => {
    setActive(section);
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="flex h-14 items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
                <SheetTrigger
                  render={
                    <Button variant="ghost" size="icon" className="lg:hidden" />
                  }
                >
                  <Menu className="h-5 w-5" />
                </SheetTrigger>
                <SheetContent side="left" className="w-72">
                  <SheetHeader>
                    <SheetTitle>Admin Menu</SheetTitle>
                  </SheetHeader>
                  <div className="px-2 space-y-1">
                    {sections.map((section) => (
                      <NavButton
                        key={section.id}
                        icon={section.icon}
                        label={section.label}
                        active={active === section.id}
                        onClick={() => navigate(section.id)}
                      />
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
              <div className="hidden lg:inline-flex h-9 w-9 rounded-xl bg-primary items-center justify-center text-primary-foreground font-bold text-sm">
                A
              </div>
              <div>
                <h1 className="font-bold leading-tight">StoreFront Admin</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  {activeSection.description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ConfirmButton
                onConfirm={resetCatalog}
                confirmLabel="Reset all data?"
                variant="outline"
                className="text-muted-foreground"
              >
                <RotateCcw className="mr-1 h-4 w-4" /> Reset Demo Data
              </ConfirmButton>
              <ButtonLink href="/" variant="outline">
                <Eye className="mr-1 h-4 w-4" /> View Store
              </ButtonLink>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 lg:py-8 flex gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block w-56 shrink-0">
          <nav className="sticky top-20 space-y-1">
            <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Overview
            </p>
            {sections.map((section) => (
              <NavButton
                key={section.id}
                icon={section.icon}
                label={section.label}
                active={active === section.id}
                onClick={() => setActive(section.id)}
              />
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0 pb-16">
          {active === "dashboard" && <DashboardPanel />}
          {active === "products" && <ProductsPanel />}
          {active === "orders" && <OrdersPanel />}
          {active === "customers" && <CustomersPanel />}
          {active === "inventory" && <InventoryPanel />}
          {active === "categories" && <CategoriesPanel />}
        </main>
      </div>
    </div>
  );
}