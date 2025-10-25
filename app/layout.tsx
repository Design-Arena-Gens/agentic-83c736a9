import "./globals.css";
import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import type { ReactNode } from "react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display"
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "Dream Finds Company | Digital Marketing Agency",
  description:
    "Dream Finds Company helps ambitious brands elevate their digital footprint with data-driven marketing campaigns."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="bg-slate-950 text-white">
        <div className="min-h-screen">{children}</div>
      </body>
    </html>
  );
}
