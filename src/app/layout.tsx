import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/JsonLd";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = "https://www.ceroliteindia.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Cerolite | Marble, Granite & Tile Care Chemicals — Since 2021",
    template: "%s | Cerolite India",
  },
  description:
    "Cerolite Chem India Pvt. Ltd. manufactures ISO 9001:2015 certified epoxy glues, stone densifiers, sealers, epoxy grouts, tile adhesives and cleaning chemicals for marble, granite, tiles and natural stone. Pan-India dealer network.",
  keywords: [
    "marble epoxy glue",
    "stone densifier",
    "epoxy tile grout",
    "marble polishing powder",
    "granite cleaner",
    "tile adhesive",
    "Cerolite",
    "stone care chemicals India",
  ],
  openGraph: {
    title: "Cerolite | Marble, Granite & Tile Care Chemicals",
    description:
      "ISO 9001:2015 certified stone care and surface protection solutions — epoxy glues, densifiers, sealers, epoxy grouts and more. Made with Italian technology.",
    url: siteUrl,
    siteName: "Cerolite India",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/hero-lobby.jpg", width: 1200, height: 630, alt: "Cerolite stone care solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cerolite | Marble, Granite & Tile Care Chemicals",
    description:
      "ISO 9001:2015 certified stone care and surface protection solutions engineered with Italian technology.",
    images: ["/images/hero-lobby.jpg"],
  },
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <LoadingScreen />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
