import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Electric Bill Audit — 3 Design Studies",
  description:
    "Three design directions for an electricity bill review service for businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
