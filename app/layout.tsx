import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";
import "./theme.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Nicolas Almeida · Software Engineer · Backend & AI Systems",
  description:
    "Software Engineer en Laredo, Cantabria. Java, Spring Boot, TypeScript, integración de LLMs y RAG.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={mono.variable}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
