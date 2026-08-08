import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "StoreFront - Premium E-Commerce",
    template: "%s | StoreFront",
  },
  description:
    "Discover premium products at StoreFront. Shop clothing, electronics, accessories, and more with fast shipping and excellent customer service.",
  keywords: [
    "ecommerce",
    "shop",
    "clothing",
    "electronics",
    "accessories",
    "premium products",
    "online store",
  ],
  authors: [{ name: "StoreFront" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "StoreFront",
    title: "StoreFront - Premium E-Commerce Store",
    description:
      "Discover premium products at unbeatable prices. Shop clothing, electronics, accessories, and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "StoreFront - Premium E-Commerce Store",
    description:
      "Discover premium products at unbeatable prices. Shop clothing, electronics, accessories, and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
