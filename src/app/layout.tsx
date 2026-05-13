import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Memória Escolar | Centro Educa Mais Aluísio Azevedo",
  description:
    "Portfólio sobre a memória escolar, o patrimônio e as transformações do Centro Educa Mais Aluísio Azevedo, em Caxias-MA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full bg-light text-dark">{children}</body>
    </html>
  );
}
