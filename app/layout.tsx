import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Paavam AI — Distribution Layer for B2B Teams",
  description:
    "Paavam AI turns your company context into a high-signal LinkedIn + Reddit content engine. Channel-native agents + human QA, orchestrated into a repeatable publishing workflow.",
  openGraph: {
    type: "website",
    siteName: "Paavam AI",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-[#fafaf8] text-[#1a1a1a]">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
