import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

export const metadata: Metadata = {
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
      <body>{children}</body>
    </html>
  );
}
