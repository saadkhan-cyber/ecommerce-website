"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const shopLinks = [
  { href: "/products", label: "All Products" },
  { href: "/products?category=clothing", label: "Clothing" },
  { href: "/products?category=electronics", label: "Electronics" },
  { href: "/products?category=accessories", label: "Accessories" },
  { href: "/products?category=footwear", label: "Footwear" },
];

const accountLinks = [
  { href: "/auth/login", label: "Login" },
  { href: "/auth/signup", label: "Sign Up" },
  { href: "/cart", label: "Cart" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/admin", label: "Admin Dashboard" },
];

const supportLinks = [
  { href: "#", label: "Contact Us" },
  { href: "#", label: "Shipping Policy" },
  { href: "#", label: "Returns & Exchanges" },
  { href: "#", label: "FAQ" },
];

const socialLinks = [
  { href: "#", label: "Twitter", icon: "X" },
  { href: "#", label: "Instagram", icon: "In" },
  { href: "#", label: "Facebook", icon: "Fb" },
  { href: "#", label: "YouTube", icon: "Yt" },
];

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 pt-16 md:pt-20 pb-8">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm group-hover:scale-105 transition-transform">
                S
              </div>
              <span className="text-xl font-bold tracking-tight">
                StoreFront
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Premium products curated for the modern lifestyle. Quality meets
              convenience in every purchase.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all duration-200"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-semibold text-sm uppercase tracking-wider">
              Shop
            </h4>
            <nav className="flex flex-col gap-3">
              {shopLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group"
                >
                  {link.label}
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Account links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-semibold text-sm uppercase tracking-wider">
              Account
            </h4>
            <nav className="flex flex-col gap-3">
              {accountLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group"
                >
                  {link.label}
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Support links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-semibold text-sm uppercase tracking-wider">
              Support
            </h4>
            <nav className="flex flex-col gap-3">
              {supportLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group"
                >
                  {link.label}
                  <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Newsletter mini */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-semibold text-sm uppercase tracking-wider">
              Stay Updated
            </h4>
            <p className="text-sm text-muted-foreground">
              Get the latest deals and new arrivals delivered to your inbox.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="px-4 py-2.5 rounded-xl bg-muted border-0 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-all"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <Separator />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} StoreFront. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Cookie Settings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
