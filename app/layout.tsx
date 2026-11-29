import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DIGDUG.DO | Flatverse Mining and Exploration Game",
  description: "DIGDUG.DO is home to Flatverse, an online mining and exploration game. Play the Testnet, explore beyond the Ice Wall, and extract finds for simulated rewards.",

  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },

  openGraph: {
    title: "DIGDUG.DO | Flatverse Mining and Exploration Game",
    description: "DIGDUG.DO is home to Flatverse, an online mining and exploration game. Play the Testnet, explore beyond the Ice Wall, and extract finds for simulated rewards.",
    url: "https://www.digdug.do/",
    siteName: "DIGDUG.DO",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "DIGDUG.DO | Flatverse Mining and Exploration Game",
    description: "DIGDUG.DO is home to Flatverse, an online mining and exploration game. Play the Testnet, explore beyond the Ice Wall, and extract finds for simulated rewards.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
