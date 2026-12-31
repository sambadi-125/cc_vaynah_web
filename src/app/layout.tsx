import type { Metadata } from "next";
import { Crimson_Text, Hanken_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const serif = Crimson_Text({ subsets: ["latin"], weight: ["400", "600"], style: ["normal", "italic"], variable: "--serif" });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--sans" });

export const metadata: Metadata = {
  title: { default: "Cultureel Centrum Vaynakh Turnhout", template: "%s | Cultureel Centrum Vaynakh Turnhout" },
  description: "Een ontmoetingsplek waar de Vaynakh cultuur, tradities en taal centraal staan, in het hart van Turnhout.",
  robots: { index: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl-BE" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
