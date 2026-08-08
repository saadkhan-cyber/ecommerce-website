import { Product } from "@/types";

export const categories = [
  { id: "clothing", name: "Clothing", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400" },
  { id: "electronics", name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400" },
  { id: "accessories", name: "Accessories", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400" },
  { id: "footwear", name: "Footwear", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Classic Leather Jacket",
    description:
      "Premium genuine leather jacket with a timeless design. Features multiple pockets, YKK zippers, and a comfortable satin lining. Perfect for any casual or semi-formal occasion.",
    price: 299.99,
    originalPrice: 399.99,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600",
    ],
    category: "clothing",
    rating: 4.8,
    reviewCount: 124,
    inStock: true,
    tags: ["leather", "jacket", "premium"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Brown"],
  },
  {
    id: "2",
    name: "Wireless Noise-Cancelling Headphones",
    description:
      "Studio-quality sound with active noise cancellation. 30-hour battery life, ultra-comfortable memory foam ear cushions, and seamless Bluetooth 5.3 connectivity.",
    price: 199.99,
    originalPrice: 249.99,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600",
    ],
    category: "electronics",
    rating: 4.9,
    reviewCount: 312,
    inStock: true,
    tags: ["headphones", "wireless", "audio"],
    colors: ["Black", "White", "Navy"],
  },
  {
    id: "3",
    name: "Minimalist Canvas Sneakers",
    description:
      "Clean, minimalist design crafted from premium canvas. Features a cushioned insole for all-day comfort and a vulcanized rubber outsole for durability.",
    price: 89.99,
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600",
    ],
    category: "footwear",
    rating: 4.5,
    reviewCount: 89,
    inStock: true,
    tags: ["sneakers", "canvas", "casual"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["White", "Black", "Beige"],
  },
  {
    id: "4",
    name: "Smart Fitness Watch",
    description:
      "Track your health and fitness with precision. Features heart rate monitoring, GPS, sleep tracking, and 7-day battery life. Water-resistant to 50 meters.",
    price: 249.99,
    originalPrice: 299.99,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600",
    ],
    category: "electronics",
    rating: 4.7,
    reviewCount: 256,
    inStock: true,
    tags: ["watch", "fitness", "smart"],
    colors: ["Black", "Silver", "Rose Gold"],
  },
  {
    id: "5",
    name: "Organic Cotton T-Shirt",
    description:
      "Ultra-soft organic cotton t-shirt with a relaxed fit. Sustainably sourced and ethically manufactured. Pre-shrunk for a consistent fit wash after wash.",
    price: 34.99,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600",
    ],
    category: "clothing",
    rating: 4.6,
    reviewCount: 178,
    inStock: true,
    tags: ["t-shirt", "organic", "cotton"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black", "Gray", "Navy"],
  },
  {
    id: "6",
    name: "Leather Crossbody Bag",
    description:
      "Handcrafted from full-grain leather with adjustable strap. Multiple compartments including a padded tablet sleeve. Ages beautifully over time.",
    price: 159.99,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600",
    ],
    category: "accessories",
    rating: 4.8,
    reviewCount: 67,
    inStock: true,
    tags: ["bag", "leather", "crossbody"],
    colors: ["Tan", "Black", "Burgundy"],
  },
  {
    id: "7",
    name: "Polarized Aviator Sunglasses",
    description:
      "Classic aviator design with polarized lenses for 100% UV protection. Lightweight titanium frame with spring hinges for a comfortable fit.",
    price: 129.99,
    originalPrice: 169.99,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    ],
    category: "accessories",
    rating: 4.4,
    reviewCount: 203,
    inStock: true,
    tags: ["sunglasses", "polarized", "aviator"],
    colors: ["Gold", "Silver", "Black"],
  },
  {
    id: "8",
    name: "Slim Fit Denim Jeans",
    description:
      "Premium selvedge denim with a modern slim fit. Features a mid-rise waist, five-pocket styling, and a slight stretch for comfort.",
    price: 119.99,
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
      "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=600",
    ],
    category: "clothing",
    rating: 4.3,
    reviewCount: 145,
    inStock: true,
    tags: ["jeans", "denim", "slim-fit"],
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Indigo", "Black", "Light Wash"],
  },
  {
    id: "9",
    name: "Portable Bluetooth Speaker",
    description:
      "Powerful 360-degree sound in a compact, waterproof design. 20-hour battery life, built-in microphone, and RGB light show. IP67 rated.",
    price: 79.99,
    originalPrice: 99.99,
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600",
    ],
    category: "electronics",
    rating: 4.6,
    reviewCount: 189,
    inStock: true,
    tags: ["speaker", "bluetooth", "portable"],
    colors: ["Black", "Blue", "Red"],
  },
  {
    id: "10",
    name: "Running Performance Shoes",
    description:
      "Engineered for speed with responsive foam cushioning and a breathable knit upper. Features a carbon fiber plate for energy return.",
    price: 179.99,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600",
    ],
    category: "footwear",
    rating: 4.9,
    reviewCount: 334,
    inStock: true,
    tags: ["running", "performance", "athletic"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Black/Red", "White/Blue", "Gray"],
  },
  {
    id: "11",
    name: "Cashmere Blend Scarf",
    description:
      "Luxuriously soft cashmere blend scarf. Lightweight yet warm, perfect for layering. Hand-finished with delicate fringe edges.",
    price: 89.99,
    images: [
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600",
      "https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?w=600",
    ],
    category: "accessories",
    rating: 4.7,
    reviewCount: 56,
    inStock: true,
    tags: ["scarf", "cashmere", "winter"],
    colors: ["Camel", "Gray", "Burgundy"],
  },
  {
    id: "12",
    name: "Mechanical Keyboard",
    description:
      "Premium mechanical keyboard with hot-swappable switches. Features per-key RGB lighting, PBT keycaps, and a solid aluminum frame.",
    price: 149.99,
    originalPrice: 179.99,
    images: [
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600",
    ],
    category: "electronics",
    rating: 4.8,
    reviewCount: 267,
    inStock: true,
    tags: ["keyboard", "mechanical", "gaming"],
    colors: ["Black", "White"],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.rating >= 4.7);
}

export function getDiscountedProducts(): Product[] {
  return products.filter((p) => p.originalPrice !== undefined);
}
