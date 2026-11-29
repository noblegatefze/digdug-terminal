import type { Metadata } from "next";
import Script from "next/script";
import LegacyTerminal from "../LegacyTerminal";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  "title": "Legacy Terminal | DIGDUG.DO",
  "description": "The Legacy Terminal is the original DIGDUG.DO experience. New players can play Flatverse Testnet at play.digdug.do.",
  "alternates": {
    "canonical": "https://old.digdug.do/"
  },
  "openGraph": {
    "title": "Legacy Terminal | DIGDUG.DO",
    "description": "The Legacy Terminal is the original DIGDUG.DO experience. New players can play Flatverse Testnet at play.digdug.do.",
    "url": "https://old.digdug.do/",
    "siteName": "DIGDUG.DO",
    "type": "website",
    "images": [
      {
        "url": "https://www.digdug.do/toastpunk-terminal-prison.png",
        "alt": "ToastPunk’s last Terminal transmission"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Legacy Terminal | DIGDUG.DO",
    "description": "The Legacy Terminal is the original DIGDUG.DO experience. New players can play Flatverse Testnet at play.digdug.do.",
    "images": [
      {
        "url": "https://www.digdug.do/toastpunk-terminal-prison.png",
        "alt": "ToastPunk’s last Terminal transmission"
      }
    ]
  }
};

export default function LegacyTerminalPage() {
  return <>
    <LegacyTerminal />
    <div style={{ position: "fixed", top: 12, right: 12, zIndex: 100 }} data-explorer-account="" />
    <Script src="https://usddd.digdug.do/explorer-account.js" strategy="afterInteractive" />
  </>;
}
