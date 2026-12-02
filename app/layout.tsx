import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Annet A — AI & Data Science Engineer",
  description: "I build intelligent products at the intersection of AI, data and thoughtful engineering."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
