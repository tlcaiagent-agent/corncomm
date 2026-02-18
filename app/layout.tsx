import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CornComm — Corn Yield Forecasting",
  description: "AI-powered corn yield forecasting for the Midwest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} flex min-h-screen`}>
        <Sidebar />
        <main className="flex-1 ml-0 md:ml-64 p-4 pt-16 md:pt-6 lg:p-8 overflow-auto">{children}</main>
      </body>
    </html>
  );
}
