import type { Metadata } from "next";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Open Source Project Explorer",
  description:
    "Explore, search, filter, and bookmark open-source projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body>
        <Navbar />

        {children}
      </body>
    </html>
  );
}