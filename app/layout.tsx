import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "💧 Aqua Quest | Water Jug Puzzle Game",
  description: "A premium fantasy-themed browser-based water jug puzzle game.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased overflow-hidden bg-black text-white w-screen h-screen flex items-center justify-center">
        {children}
      </body>
    </html>
  );
}
