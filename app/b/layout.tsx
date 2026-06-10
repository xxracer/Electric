import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "../globals.css";
import "./b.css";

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Electric Bill Audit — Bold Concept",
  description: "A bold, agency-style design direction for the electricity bill review service.",
};

export default function ModelBLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${space.variable} antialiased`}>
      {children}
    </div>
  );
}
