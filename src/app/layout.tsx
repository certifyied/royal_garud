import type { Metadata, Viewport } from "next";
import { Suspense, type ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { NavigationFocus } from "@/components/NavigationFocus";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Royal Garud Aviation Ventures | Precision That Rises Above",
    template: "%s | Royal Garud Aviation Ventures",
  },
  description:
    "Royal Garud Aviation Ventures brings together professional aviation training, recruitment and workforce solutions, and institutional partnerships.",
  icons: { icon: "/favicon.png" },
};

export const viewport: Viewport = { themeColor: "#101E35" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-24 bg-gold px-4 py-3 font-bold text-navy focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <Suspense fallback={null}>
          <NavigationFocus />
        </Suspense>
      </body>
    </html>
  );
}
