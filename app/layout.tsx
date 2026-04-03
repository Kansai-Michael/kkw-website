import type { Metadata } from "next";
import { Oswald, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ClientLayout from "@/components/ClientLayout";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kansai Karate Willawong | Traditional Karate for Kids, Teens & Adults",
  description: "Traditional Shitoryu Shukokai karate for families in Willawong. Cubs, Little Lions, Juniors and Adults & Teens classes. Book a free trial today.",
  keywords: "karate willawong, kids karate brisbane south, martial arts willawong, karate classes willawong",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "name": "Kansai Karate Willawong",
  "description": "Traditional Japanese karate for kids, teens and adults in Willawong QLD. Programs for all ages: Cubs (3-4), Little Lions (5-7), Juniors (8-12), and Adults & Teens (13+).",
  "url": "https://kansaikaratewillawong.com.au",
  "telephone": "+61421366355",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Unit 3, 14 Buttonwood Place",
    "addressLocality": "Willawong",
    "addressRegion": "QLD",
    "postalCode": "4110",
    "addressCountry": "AU"
  },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Wednesday", "Thursday", "Friday"], "opens": "16:30", "closes": "20:30" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "08:00", "closes": "12:00" }
  ],
  "priceRange": "$$",
  "image": "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02/KKA-Logo-Trans-background.png",
  "sameAs": [
    "https://www.facebook.com/kansaikaratewillawong",
    "https://www.instagram.com/kansaikaratewillawong"
  ]
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Kansai Karate Willawong",
  "url": "https://kansaikaratewillawong.com.au",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://kansaikaratewillawong.com.au/?s={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${sourceSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ClientLayout>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </ClientLayout>
      </body>
    </html>
  );
}
