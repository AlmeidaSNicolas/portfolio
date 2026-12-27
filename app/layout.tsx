import type { Metadata } from "next";
import localFont from "next/font/local";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const overpass = localFont({
  src: [
    { path: "./fonts/overpass-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/overpass-latin-700-normal.woff2", weight: "700" },
    { path: "./fonts/overpass-latin-900-normal.woff2", weight: "900" },
  ],
  variable: "--font",
});

export const metadata: Metadata = {
  title: "Nicolas Almeida · Software Engineer · Backend & AI Systems",
  description:
    "Software Engineer en Laredo, Cantabria. Java, Spring Boot, TypeScript, integración de LLMs y RAG.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={overpass.variable}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
