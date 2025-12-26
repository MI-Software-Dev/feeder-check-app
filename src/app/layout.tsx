import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { Navbar, Tabs } from "@/client/layout";
import { ThemeProvider } from "@/client/hooks";

export const metadata: Metadata = {
  title: "Feeder Check App",
  description: "Check width pitch and feed layout for SMT machines",
  generator: "MI Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ThemeProvider>
        <Navbar />
        <div className="container mx-auto px-4 py-6">
          <Tabs />
          {children}
        </div>
      </ThemeProvider>
    </html>
  );
}
