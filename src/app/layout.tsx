import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Odon Fidinjanaharisoa — Full-Stack Web Developer",
  description:
    "Minimalist bilingual (EN/FR) portfolio of Odon Fidinjanaharisoa, Full-Stack Web Developer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#f7f7f5] text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}