import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kagashi",
  description:
    "Talk to your models. See what they think. — a self-hosted LLM chat playground with visible tool-calling and zero black boxes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-neutral-950 text-neutral-50">
        {children}
      </body>
    </html>
  );
}
