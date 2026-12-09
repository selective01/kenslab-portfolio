import type { Metadata } from "next";
import { Archivo, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { getSiteSettings } from "@/lib/content";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: "variable", axes: ["wdth"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kenslab-portfolio.vercel.app";
  const settings = await getSiteSettings();
  // 1200×630 JPEG (~60 KB). Can be replaced from Admin → Settings → Share image.
  const shareImage = settings?.og_image_url
    ? { url: settings.og_image_url }
    : { url: "/og-image.jpg", width: 1200, height: 630, alt: "KensLab: Building Scalable Web Platforms" };
  return {
    metadataBase: new URL(siteUrl),
    title: settings?.site_title || "KensLab | Kenechukwu Obaji",
    description: settings?.site_description || "Full-stack product developer.",
    icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
    openGraph: { images: [shareImage] },
    twitter: { card: "summary_large_image", images: [shareImage] },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
