// RootLayout.tsx (Server)
import { ReactNode } from "react";
import { Tajawal } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import ClientTheme from "@/components/ClientTheme";


const tajawal = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700"] });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className="light">
      <body className={tajawal.className}>
        <ClientTheme>
          {children}
        </ClientTheme>
        <Toaster />
      </body>
    </html>
  );
}
