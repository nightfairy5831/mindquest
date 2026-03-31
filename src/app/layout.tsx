import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MindQuest | Discover Your Child's Potential Through Play",
  description:
    "MindQuest is a game-based platform by the GATE Center that helps identify and develop children's unique abilities through interactive play and AI-powered assessment.",
  keywords: [
    "children assessment",
    "gifted education",
    "cognitive development",
    "game-based learning",
    "child potential",
    "GATE Center",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full`}>
      <body className="font-poppins min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
