import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

// next/font baixa a fonte no build e serve junto com o site (sem requisição ao Google no navegador).
const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | Imobiliária Noruega",
    default: "Imobiliária Noruega",
  },
  description: "Login com Next.js e MySQL.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className={geist.className}>{children}</body>
    </html>
  );
}
