import type { Metadata, Viewport } from "next";
import { Jura } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Footer } from "@/components/footer/footer";
import Navbar from "@/components/navbar/navbar";
import ScrollToTopButton from "@/components/ui/scroll-to-to-bottom";
import { SITE_URL } from "@/lib/site";
import { SiteChrome } from "@/components/site-chrome";
import { profile, site } from "@/lib/content";

//Google Fonts
const jura = Jura({
  weight: ["400", "500", "600", "700"],
  variable: "--font-jura",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// Le site est conçu en sombre : on l'indique au navigateur pour qu'un téléphone
// en mode clair (ou en « mode sombre forcé ») n'inverse pas les couleurs.
export const viewport: Viewport = {
  themeColor: "#262626",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: site.seoTitle,
    template: `%s | ${site.seoTitle}`,
  },
  description: site.seoDescription,
  keywords: ["game design", "portfolio", "game designer", "ux", "level design"],
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: {
    title: site.seoTitle,
    description: site.seoDescription,
    url: "/",
    siteName: site.seoTitle,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seoTitle,
    description: site.seoDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={` ${jura.variable} antialiased`}>
        <SiteChrome>
          <ScrollToTopButton />
        </SiteChrome>
        <Toaster position="top-right" />
        <SiteChrome>
          <header>
            <Navbar />
          </header>
        </SiteChrome>
        <main>{children}</main>
        <SiteChrome>
          <footer>
            <Footer />
          </footer>
        </SiteChrome>
      </body>
    </html>
  );
}
