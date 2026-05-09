import type { Metadata } from "next";
import { Pixelify_Sans } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/Layout/LenisProvider";
import Navbar from "@/components/UI/Navbar";
import CustomCursor from "@/components/UI/CustomCursor";
import ScrollProgressBar from "@/components/UI/ScrollProgressBar";

const pixelify = Pixelify_Sans({ 
  subsets: ["latin"],
  variable: "--font-pixelify",
});

export const metadata: Metadata = {
  title: "Suman Dhami | Seasonal Portfolio",
  description: "Portfolio of Suman Dhami - BEI student, co-founder of AlpineRoot Technologies, full-stack/AI developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap" rel="stylesheet" />
      </head>
      <body className={`${pixelify.variable} antialiased`}>
        <LenisProvider>
          <CustomCursor />
          <ScrollProgressBar />
          <Navbar />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
