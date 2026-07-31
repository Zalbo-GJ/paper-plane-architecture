import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paper Plane Architecture",
  description:
    "Paper Plane Architecture — Education, civic, commercial, religious, athletic, healthcare, and housing design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
