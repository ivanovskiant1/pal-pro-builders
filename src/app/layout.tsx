import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Pal-Pro Builders | NJ/NY Construction",
    template: "%s | Pal-Pro Builders",
  },
  description:
    "Pal-Pro Builders, LLC — $1-20M residential & commercial construction in NJ/NY. DPMC classified, SDA prequalified, $20M bonded.",
  icons: { icon: "/favicon.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Pal-Pro Builders, LLC",
  image: "/images/lincoln-elementary.jpg",
  telephone: "201-347-3217",
  email: "mail@palprobuilders.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "40 Vreeland Ave, Suite 105",
    addressLocality: "Totowa",
    addressRegion: "NJ",
    postalCode: "07512",
    addressCountry: "US",
  },
  url: "https://palprobuilders.com",
  foundingDate: "2013",
  areaServed: ["New Jersey", "New York"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
