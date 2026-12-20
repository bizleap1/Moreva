import { DM_Sans, Newsreader } from "next/font/google";
import CartDrawer from "@/components/CartDrawer";
import CartProvider from "@/components/CartProvider";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/data/site";
import "./globals.css";

const heading = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-heading", display: "swap" });
const body = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "MOREVA | Moringa powder and tablets from our own farm", template: "%s | MOREVA" },
  description: "Moringa leaf powder and tablets, grown, solar-dried and packed by a mother and daughter in Vidisha, Madhya Pradesh. Free shipping from ₹500.",
  openGraph: { type: "website", siteName: "MOREVA", locale: "en_IN", images: [{ url: "/images/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#FAF7EE" };

export default function RootLayout({ children }) {
  const organisation = {
    "@context": "https://schema.org", "@type": "Organization", name: "MOREVA", legalName: site.company,
    url: site.url, logo: `${site.url}/images/logo.png`, email: site.email, telephone: site.phone, sameAs: [site.instagram],
  };
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      </body>
    </html>
  );
}