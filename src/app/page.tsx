"use client";

import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Truck,
  Shield,
  Headphones,
  RotateCcw,
  Sparkles,
  Star,
  Zap,
  CheckCircle2,
  Package,
  CreditCard,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/products/ProductCard";
import { useCatalogStore } from "@/lib/catalog";
import { FlashSaleCountdown } from "@/components/home/FlashSaleCountdown";
import { Testimonials } from "@/components/home/Testimonials";
import { BrandLogos } from "@/components/home/BrandLogos";
import { NewsletterForm } from "@/components/layout/NewsletterForm";

const features = [
  {
    icon: Truck,
    label: "Free Shipping",
    desc: "On orders over $50",
  },
  {
    icon: Shield,
    label: "Secure Payment",
    desc: "100% protected",
  },
  {
    icon: RotateCcw,
    label: "Easy Returns",
    desc: "30-day policy",
  },
  {
    icon: Headphones,
    label: "24/7 Support",
    desc: "Always here to help",
  },
];

const trustBadges = [
  { icon: Package, label: "Premium Quality" },
  { icon: CreditCard, label: "Secure Checkout" },
  { icon: Truck, label: "Fast Delivery" },
  { icon: CheckCircle2, label: "Authentic Products" },
];

function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[calc(100vh-96px)] flex items-center justify-center">
      {/* Full-width background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920"
          alt="Premium shopping experience"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Dark overlay with blur for text readability */}
        <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" />
        {/* Subtle gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Content centered over background */}
      <div className="container relative z-10 mx-auto px-4 py-16 sm:py-20 md:py-24">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-white border border-white/20 mb-8"
          >
            <Sparkles className="h-3.5 w-3.5" />
            New Collection 2025
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.1] text-white drop-shadow-lg"
          >
            Shop the{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-primary">Future</span>
              <span className="absolute bottom-1 left-0 right-0 h-3 bg-primary/30 -rotate-1" />
            </span>{" "}
            of Style
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg sm:text-xl text-white/80 max-w-xl mx-auto mt-6 text-balance leading-relaxed drop-shadow-md"
          >
            Discover curated collections of premium products. From cutting-edge
            electronics to timeless fashion, find everything you need.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <ButtonLink size="lg" href="/products" className="h-13 px-8 text-base rounded-xl shadow-lg">
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </ButtonLink>
            <ButtonLink
              size="lg"
              variant="outline"
              href="/products?category=clothing"
              className="h-13 px-8 text-base rounded-xl bg-white/10 backdrop-blur-md border-white/25 text-white hover:bg-white/20 shadow-lg"
            >
              Browse Collections
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center gap-8 mt-12 pt-6 border-t border-white/15"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-10 w-10 rounded-full border-2 border-white/30 bg-white/20 backdrop-blur-sm flex items-center justify-center text-xs font-medium text-white"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-sm text-white/70 mt-0.5">
                Trusted by <span className="font-semibold text-white">2,000+</span> customers
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturesBar() {
  return (
    <section className="border-y bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-border">
          {features.map((feature) => (
            <div
              key={feature.label}
              className="flex items-center gap-3 py-5 px-4 md:px-6"
            >
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">{feature.label}</p>
                <p className="text-xs text-muted-foreground">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  const categories = useCatalogStore((s) => s.categories);
  const products = useCatalogStore((s) => s.products);
  return (
    <section className="container mx-auto px-4 py-16 sm:py-20 md:py-24">
      <div className="flex items-end justify-between mb-10">
        <div>
          <Badge variant="secondary" className="mb-3">Categories</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Shop by Category
          </h2>
        </div>
        <ButtonLink variant="ghost" href="/products" className="hidden sm:inline-flex">
          View All <ArrowRight className="ml-2 h-4 w-4" />
        </ButtonLink>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {categories.map((category) => (
          <Link key={category.id} href={`/products?category=${category.id}`}>
            <Card className="group overflow-hidden border-0 bg-muted/50 hover:bg-muted transition-all duration-500 cursor-pointer hover:shadow-xl hover:-translate-y-1">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <h3 className="text-white font-bold text-lg md:text-xl">
                    {category.name}
                  </h3>
                  <p className="text-white/70 text-sm mt-1">
                    {products.filter((p) => p.category === category.id).length} products
                  </p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
      <div className="mt-6 sm:hidden text-center">
        <ButtonLink variant="ghost" href="/products">
          View All <ArrowRight className="ml-2 h-4 w-4" />
        </ButtonLink>
      </div>
    </section>
  );
}

function FeaturedProductsSection() {
  const featured = useCatalogStore((s) => s.products).filter(
    (p) => p.rating >= 4.7 && p.originalPrice === undefined
  );

  return (
    <section className="bg-muted/30">
      <div className="container mx-auto px-4 py-16 sm:py-20 md:py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <Badge variant="secondary" className="mb-3">Featured</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">
              Featured Products
            </h2>
            <p className="text-muted-foreground mt-2">
              Handpicked items just for you
            </p>
          </div>
          <ButtonLink variant="ghost" href="/products">
            View All <ArrowRight className="ml-2 h-4 w-4" />
          </ButtonLink>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlashSaleSection() {
  const deals = useCatalogStore((s) => s.products).filter(
    (p) => p.originalPrice !== undefined
  );

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background to-background/90" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-primary blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-primary blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 py-16 sm:py-20 md:py-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Zap className="h-5 w-5 text-red-500 fill-red-500" />
              <Badge className="bg-red-500 hover:bg-red-600 text-white">
                Flash Sale
              </Badge>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-balance">
              Today&apos;s Deals
            </h2>
            <p className="text-white/60 mt-2">
              Limited time offers on premium products
            </p>
          </div>
          <FlashSaleCountdown />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {deals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <ButtonLink
            href="/products"
            className="bg-white text-foreground hover:bg-white/90 h-12 px-8 rounded-xl"
          >
            Shop All Deals
            <ArrowRight className="ml-2 h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function BestSellersSection() {
  const bestSellers = [...useCatalogStore((s) => s.products)]
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 4);

  return (
    <section className="container mx-auto px-4 py-16 sm:py-20 md:py-24">
      <div className="flex items-end justify-between mb-10">
        <div>
          <Badge variant="secondary" className="mb-3">Best Sellers</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Customer Favorites
          </h2>
          <p className="text-muted-foreground mt-2">
            Most loved by our community
          </p>
        </div>
        <ButtonLink variant="ghost" href="/products">
          View All <ArrowRight className="ml-2 h-4 w-4" />
        </ButtonLink>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bestSellers.map((product, idx) => (
          <div key={product.id} className="relative">
            {idx < 3 && (
              <div className="absolute -top-3 -left-3 z-10 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shadow-lg">
                #{idx + 1}
              </div>
            )}
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4 py-16 sm:py-20 md:py-24">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-3">Testimonials</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            Don&apos;t just take our word for it &mdash; hear from thousands of happy customers
          </p>
        </div>
        <div className="overflow-hidden -mx-4 px-4">
          <Testimonials />
        </div>
      </div>
    </section>
  );
}

function BrandLogosSection() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-20 md:py-24">
      <div className="text-center mb-10">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Trusted by leading brands
        </p>
      </div>
      <BrandLogos />
    </section>
  );
}

function TrustSection() {
  return (
    <section className="border-y bg-muted/30">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {trustBadges.map((badge) => (
            <div key={badge.label} className="flex flex-col items-center text-center gap-3">
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <badge.icon className="h-7 w-7 text-primary" />
              </div>
              <p className="font-semibold text-sm">{badge.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-white blur-3xl" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-white blur-3xl" />
      </div>
      <div className="container relative mx-auto px-4 py-16 sm:py-20 md:py-24 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-balance mb-4">
          Stay in the Loop
        </h2>
        <p className="max-w-lg mx-auto text-white/80 text-balance mb-8">
          Subscribe to our newsletter for exclusive deals, new arrivals, and 10% off
          your first order.
        </p>
        <div className="max-w-md mx-auto">
          <NewsletterForm />
        </div>
        <p className="text-xs text-white/60 mt-4">
          No spam, unsubscribe at any time. We respect your privacy.
        </p>
      </div>
    </section>
  );
}

function HomePageContent() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturesBar />
      <CategoriesSection />
      <FlashSaleSection />
      <FeaturedProductsSection />
      <BestSellersSection />
      <TestimonialsSection />
      <BrandLogosSection />
      <TrustSection />
      <NewsletterSection />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold animate-pulse">
              S
            </div>
            <p className="text-sm text-muted-foreground">Loading...</p>
          </div>
        </div>
      }
    >
      <HomePageContent />
    </Suspense>
  );
}
