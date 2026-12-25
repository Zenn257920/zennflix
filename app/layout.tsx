import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
export const metadata: Metadata = { title: "ZennFlix", description: "Streaming platform" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="my">
      <body className="min-h-screen pb-24 md:pb-10">
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
