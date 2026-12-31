import type { Metadata } from "next";
import Script from "next/script";

const title = "Legacy Terminal archived | DIGDUG.DO";
const description = "The Legacy Terminal retired on 1 January 2027. Move your account to Flatverse Passport.";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title,
  description,
  alternates: { canonical: "https://old.digdug.do/" },
  openGraph: {
    title, description, url: "https://old.digdug.do/", siteName: "DIGDUG.DO", type: "website",
    images: [{ url: "https://www.digdug.do/toastpunk-terminal-prison.png", alt: "ToastPunk’s last Terminal transmission" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["https://www.digdug.do/toastpunk-terminal-prison.png"] },
};

export default function ArchivedTerminal() {
  return (
    <main className="lt">
      <style>{`
        .lt{min-height:100vh;background:#04101e;color:#f7fbff;font:16px/1.55 var(--font-geist-sans),system-ui,sans-serif;padding:24px clamp(14px,4vw,64px) 40px}
        .lt *{box-sizing:border-box}
        .lt h1,.lt h2,.lt p{margin:0}
        .lt-shell{max-width:920px;margin:auto;display:grid;gap:16px}
        .lt-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px 18px;padding:11px 17px;border:1px solid #37dcec;border-radius:7px;background:#061c2d}
        .lt-brand{color:#f6fbff;text-decoration:none;font-size:clamp(21px,2.4vw,31px);font-weight:900;letter-spacing:-.045em;line-height:1.1}
        .lt-card{border:1px solid #24536e;border-radius:8px;background:#061828;overflow:hidden}
        .lt-card>img{display:block;width:100%;aspect-ratio:2.2;object-fit:cover;object-position:50% 40%}
        .lt-copy{display:grid;gap:12px;padding:clamp(18px,3vw,30px)}
        .lt-copy h1{font-size:clamp(30px,5vw,50px);font-weight:900;letter-spacing:-.045em;line-height:1.05}
        .lt-copy h2{font-size:20px;font-weight:750}
        .lt-copy p{color:#cadcec;max-width:65ch}
        .lt-date{color:#ffe78f!important;font-weight:700}
        .lt-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}
        .lt-actions a{display:inline-flex;align-items:center;min-height:44px;padding:9px 16px;border-radius:6px;font-weight:800;text-decoration:none;border:1px solid #38657b;color:#c7faff;background:#10273a}
        .lt-actions a.lt-main{background:linear-gradient(#ffdc54,#ffb400);border-color:#ffeb9e;color:#07121b}
        .lt a:focus-visible{outline:3px solid #ffc624;outline-offset:4px}
        .lt-copy p a{color:#c7faff}
      `}</style>
      <div className="lt-shell">
        <header className="lt-head">
          <a className="lt-brand" href="https://www.digdug.do/">DIGDUG.DO</a>
          <div data-explorer-account="" />
        </header>
        <section className="lt-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/toastpunk-terminal-prison.png" alt="ToastPunk is pulled through the Terminal screen toward the barred Ice Wall prison" />
          <div className="lt-copy">
            <h1>Legacy Terminal archived</h1>
            <p className="lt-date">Retired 1 January 2027 at 00:00 UTC</p>
            <p>The Terminal is closed. Login, digging, claims and withdrawals no longer run here.</p>
            <h2>Had a Terminal account?</h2>
            <p>You can still move it to Flatverse Passport with your old username and Terminal Pass. Legacy accounts may qualify for a bonus. Your account records have been kept.</p>
            <div className="lt-actions">
              <a className="lt-main" href="https://www.digdug.do/#enrollment">Move to Passport</a>
              <a href="https://play.digdug.do/">Play Flatverse</a>
              <a href="https://fund.digdug.do/">Fund Network</a>
            </div>
            <p>Need help? Email <a href="mailto:usddd@digdug.do">usddd@digdug.do</a>.</p>
          </div>
        </section>
      </div>
      <Script src="https://usddd.digdug.do/explorer-account.js" strategy="afterInteractive" />
    </main>
  );
}
