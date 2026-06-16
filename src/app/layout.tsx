import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import { school } from "@/lib/data";

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const siteUrl = "https://maparigurukul.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${school.name} | CBSE School in Lonar, Buldhana`,
    template: `%s | ${school.name}`,
  },
  description:
    "Mapari Gurukul International School, Lonar — a premier CBSE, English-medium school in Lonar, Buldhana (Maharashtra). Nurturing future-ready learners from Pre-Primary to Class 10 with smart classrooms, sports, arts and value-based education.",
  keywords: [
    "Mapari Gurukul International School",
    "CBSE school Lonar",
    "best school in Lonar",
    "Buldhana CBSE school",
    "English medium school Lonar",
    "admissions Lonar school",
  ],
  authors: [{ name: school.name }],
  openGraph: {
    title: `${school.name} | CBSE School in Lonar`,
    description:
      "Shaping the future of the next generation. CBSE English-medium education from Pre-Primary to Class 10 in Lonar, Buldhana.",
    url: siteUrl,
    siteName: school.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${school.name} | CBSE School in Lonar`,
    description:
      "Shaping the future of the next generation. CBSE English-medium school in Lonar, Buldhana.",
  },
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white text-slate-800 antialiased font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
