import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "@/app/globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"]
});

export const metadata: Metadata = {
  title: "Splitwise Mobile UI · Agentic",
  description:
    "A mobile-first Splitwise-inspired expense sharing experience built with a modern design system."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={roboto.className}>{children}</body>
    </html>
  );
}
