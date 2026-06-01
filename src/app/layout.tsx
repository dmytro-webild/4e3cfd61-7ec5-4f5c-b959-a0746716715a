import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'KopiKita Nilai | Premium Coffee, Matcha & Mocktails',
  description: 'Enjoy premium coffee, matcha and signature drinks at KopiKita Nilai. Open daily until 1AM. Visit us or order via WhatsApp.',
  keywords: ["KopiKita Nilai, Coffee Nilai, Cafe Nilai, Coffee Shop Nilai, Matcha Nilai, Best Cafe Nilai, Coffee Near Me"],
  openGraph: {
    "title": "KopiKita Nilai | Premium Coffee, Matcha & Mocktails",
    "description": "Enjoy premium coffee, matcha and signature drinks at KopiKita Nilai. Open daily until 1AM. Visit us or order via WhatsApp.",
    "url": "https://www.kopikitanilai.com",
    "siteName": "KopiKita Nilai",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/busy-asian-journalist-takes-interview-famous-celebrity-makes-notes-notepad_273609-18135.jpg",
        "alt": "KopiKita Nilai Cafe"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "KopiKita Nilai | Premium Coffee, Matcha & Mocktails",
    "description": "Enjoy premium coffee, matcha and signature drinks at KopiKita Nilai. Open daily until 1AM. Visit us or order via WhatsApp.",
    "images": [
      "http://img.b2bpic.net/free-photo/busy-asian-journalist-takes-interview-famous-celebrity-makes-notes-notepad_273609-18135.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
