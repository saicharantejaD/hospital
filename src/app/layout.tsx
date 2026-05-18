import type { Metadata } from "next";
import { Inter, Open_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sharvex Health Care - Premier Healthcare Clinic in Hyderabad",
  description:
    "Sharvex Health Care provides comprehensive healthcare services with experienced doctors and personalized care. Book appointments for general medicine, diagnostics, and wellness checkups in Hyderabad.",
  keywords: [
    "Sharvex Health Care",
    "healthcare",
    "clinic",
    "Hyderabad",
    "doctor",
    "medical",
    "wellness",
    "diagnostics",
  ],
  authors: [{ name: "Sharvex Health Care" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "Sharvex Health Care - Premier Healthcare Clinic in Hyderabad",
    description:
      "Comprehensive healthcare services with experienced doctors and personalized care in Hyderabad.",
    siteName: "Sharvex Health Care",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharvex Health Care - Premier Healthcare Clinic in Hyderabad",
    description:
      "Comprehensive healthcare services with experienced doctors and personalized care in Hyderabad.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${openSans.variable} antialiased bg-background text-foreground font-[family-name:var(--font-open-sans)]`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
