import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["200", "400", "500", "600", "700", "800", "900"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Electric Bill Audit — Stop Overpaying on Business Power",
  description: "A live audit of your commercial electricity bill. We surface the traps your supplier doesn't show you.",
};

import "./a.css";

export default function ModelALayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.variable} ${jetbrains.variable} antialiased`}>
      {children}
    </div>
  );
}
