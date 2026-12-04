import type { Metadata } from "next";
import "@fontsource/ibm-plex-serif/latin-400.css";
import "@fontsource/ibm-plex-serif/latin-500.css";
import "@fontsource/ibm-plex-serif/latin-600.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  title: {
    default: "Veera Neerukonda | CS Graduate Student & ML Engineer",
    template: "%s | Veera Neerukonda",
  },
  description:
    "Portfolio of Veera Neerukonda — CS graduate student at Mizzou, ML & IoT research engineer, full-stack builder.",
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  openGraph: { type: "website", title: "Veera Neerukonda", description: "Portfolio of Veera Neerukonda — CS graduate student at Mizzou, ML & IoT research engineer, full-stack builder." },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg text-ink font-sans antialiased">
        <a href="#main" className="skip-link">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
