import type { Metadata } from "next";
import { Nunito, Geist_Mono } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ColorCoded | Read piano music in color",
  description: "ColorCoded colors every note in your sheet music by letter name, suggests fingering, and turns the page into falling notes. For beginners and returning players.",
  openGraph: {
    title: "ColorCoded | Read piano music in color",
    description: "Scan your sheet music. Every note gets its color. For beginners and returning players.",
    images: [{ url: "/mary-after.png", width: 900, height: 480 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ColorCoded | Read piano music in color",
    description: "Scan your sheet music. Every note gets its color. For beginners and returning players.",
    images: ["/mary-after.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
