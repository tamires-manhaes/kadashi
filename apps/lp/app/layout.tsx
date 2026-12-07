import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kagashi",
  description:
    "Chat com LLM self-hosted — controlando todo o streaming, tool-calling e observabilidade.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-neutral-950 text-neutral-50">
        {children}
      </body>
    </html>
  );
}
