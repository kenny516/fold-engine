import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { SiteAnalytics } from "@/components/SiteAnalytics";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: "fold-engine: box dielines that actually fold",
  description:
    "Design a box, watch it fold in 3D, and download cut files for your printer, Cricut or laser. Open source, and usable by Claude and Codex as an MCP tool.",
  openGraph: {
    title: "fold-engine",
    description: "Box dielines that actually fold. Checked in 3D, ready for your cutter.",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#1f4c3c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
