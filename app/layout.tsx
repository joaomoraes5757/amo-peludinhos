import type { Metadata } from "next";
import { Fraunces, Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  // Versão de demonstração: fora do Google. Remover esta linha no site oficial da ONG.
  robots: { index: false, follow: false },
  title: "Amo Peludinhos Itajaí — adoção responsável de cães e gatos",
  description:
    "Protetora independente de cães e gatos em Itajaí–SC. Conheça os animais disponíveis para adoção responsável.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} ${fraunces.variable} h-full`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
