import SmoothScroll from "@/components/SmoothScroll";
import type { Metadata } from "next";

import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "T.S.R Builders",
  description: "Luxury Construction & Architecture",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.className}>

  <SmoothScroll />

  {children}

</body>
    </html>
  );
}