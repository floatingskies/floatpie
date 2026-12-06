import type { Metadata } from "next";
import { Press_Start_2P, Silkscreen, VT323 } from "next/font/google";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import { asset } from "@/lib/asset";
import "./globals.css";

// The desktop's pixel faces, in the three roles the site needs them: titles,
// labels and commands, and running text.
const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pressstart",
  display: "swap",
});

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-silkscreen",
  display: "swap",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
  display: "swap",
});

// Origin only: the social-preview image is resolved against it, and the base
// path is already part of the asset URL. The Pages workflow sets SITE_URL.
const siteUrl = new URL(process.env.SITE_URL ?? "https://floatingskies.github.io");

const title = "Floatpie - a retrogaming desk in pixel-art KDE Plasma";
const description =
  "A retrogaming desk on Aurora's base: RetroArch, EmulationStation-DE and RetroDECK install on first boot, ~/ROMs is ready, pads and HDMI-CEC work, old machines get an OpenGL fallback, and the desktop is a locked pixel-art Plasma 6 with its own theme, icon set, fonts and nineteen mascots.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Floatpie",
    images: [{ url: asset("/brand/logo.png"), width: 462, height: 480, alt: "Floatpie" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [asset("/brand/logo.png")],
  },
  icons: {
    icon: asset("/brand/icon.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${pressStart.variable} ${silkscreen.variable} ${vt323.variable}`}
    >
      <body className="min-h-dvh font-sans">
        <SiteHeader />
        {children}
        <Footer />
      </body>
    </html>
  );
}
