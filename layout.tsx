import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GOOGLE_FONTS_URL } from "@/lib/types";
import "./globals.css";

export const metadata: Metadata = {
  title: "QSL Facile — Studio Graphique & Cartes QSL (100% Pro Déverrouillé)",
  description:
    "Studio créatif complet identique à Canva avec toutes les fonctionnalités Pro déverrouillées gratuitement : cartes QSL Recto/Verso, modèles, détourage photo, export HD/SVG/PDF 300 DPI, graphiques, QR codes, animations et identité visuelle. Créé par 14SD006 Bruno (bruno312design@gmail.com).",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link href={GOOGLE_FONTS_URL} rel="stylesheet" />
      </head>
      <body className="bg-[#F4F5F7] text-[#0E1318] antialiased overflow-x-hidden selection:bg-[#7D2AE8]/20 selection:text-[#7D2AE8]">
        {children}
      </body>
    </html>
  );
}
