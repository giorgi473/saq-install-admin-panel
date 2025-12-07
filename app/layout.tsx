import type React from "react";
import type { Metadata } from "next";
import { Noto_Sans_Georgian } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

const georgianFont = Noto_Sans_Georgian({
  subsets: ["georgian", "latin"],
  weight: ["400", "700"],
  variable: "--font-georgian",
});

export const metadata: Metadata = {
  title: "Turism Admin Panel",
  description: "Professional admin dashboard",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      afterSignInUrl="/dashboard"
      afterSignUpUrl="/dashboard"
      appearance={{
        elements: {
          card: "bg-slate-900",
          popoverCard: "bg-slate-900 border-slate-800",
          popoverActionButton: "text-white hover:bg-slate-800",
        },
      }}
    >
      <html lang="en" className={`${georgianFont.variable}`}>
        <head>
          <link rel="icon" href="/logo/logo.svg" sizes="any" />
        </head>
        <body className={`font-georgian antialiased`}>
          {children}
          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  );
}
