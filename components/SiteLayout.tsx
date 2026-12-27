import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import "@/app/globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
});

export default function SiteLayout({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: "en" | "de";
}) {
  return (
    <html lang={locale} className={`${geist.variable} ${playfair.variable}`}>
      <body>
        <SiteHeader locale={locale} />
        <main>{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
