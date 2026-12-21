import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {Navbar} from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SITE_URL } from "@/lib/constants/site.constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cabs in Maharashtra for Outstation, Airport & Local Trips | Matoshree Cabs",
    template: "%s | Matoshree Cabs",
  },
  description:
    "Book cabs across Maharashtra for local, outstation, airport and rental trips. Clean cars, fixed fares and reliable drivers in Pune, Mumbai, Nashik, Nagpur and more.",
  keywords: [
    "Matoshree Cabs",
    "cabs in Maharashtra",
    "Pune to Mumbai cab",
    "Pune airport taxi",
    "outstation cab Pune",
  ],
  // No canonical, og:url or og:title here: child pages inherit whatever the
  // root layout sets, which would point every page at the homepage.
  openGraph: {
    type: "website",
    siteName: "Matoshree Cabs",
  },
  verification: {
    google: "rr2ywrz9-4g8MHPWFCY9_WPrV3PRktd0myn-bFMLNmo",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
           <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
