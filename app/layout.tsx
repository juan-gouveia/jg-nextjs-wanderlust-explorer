import "./globals.css";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";

export const metadata: Metadata = {
  title: {
    default: "Wanderlust",
    template: "%s | Wanderlust",
  },
  description:
    "Descubre aventuras, sabores y experiencias únicas alrededor del mundo.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-slate-50 text-slate-900">
        <Navbar />
        <Suspense fallback={null}>
          <SearchBar />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
