import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Professional Websites for Stationery Shops & Xerox Centers | Starting ₹5,000",
  description:
    "Get a professional website for your stationery shop, Xerox center, printing shop, or computer center. Mobile responsive, WhatsApp integration, Google Maps. Starting from ₹5,000.",
  keywords:
    "stationery shop website, xerox center website, printing shop website, local business website, computer center website",
  openGraph: {
    title: "Professional Websites for Stationery & Printing Businesses",
    description: "Your shop is open 12 hours. Your website works 24/7. Starting ₹5,000.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
