import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simulasi CAT SKD CPNS 2026 | KepmenPANRB No. 674 Tahun 2026",
  description:
    "Aplikasi simulasi CAT SKD CPNS 2026 (TWK, TIU, TKP) dengan pengacakan soal dan opsi, generator TIU, serta evaluasi passing grade KepmenPANRB Nomor 674 Tahun 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-100 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
