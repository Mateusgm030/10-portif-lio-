import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Alexandre Silva | Engenheiro de Software & Especialista em IA",
  description:
    "Portfólio profissional de Alexandre Silva - Engenheiro de Software & Especialista em Inteligência Artificial. Desenvolvo aplicações web modernas, agentes autônomos e sistemas escaláveis.",
  keywords: [
    "Engenheiro de Software",
    "Especialista em IA",
    "Inteligência Artificial",
    "Gemini API",
    "Vertex AI",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Python",
    "Supabase",
    "RAG",
    "Desenvolvimento Web"
  ],
  authors: [{ name: "Alexandre Silva" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark scroll-smooth">
      <body className="antialiased bg-slate-950 text-gray-100 font-sans">
        {children}
      </body>
    </html>
  );
}
