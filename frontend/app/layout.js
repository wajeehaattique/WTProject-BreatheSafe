import { Archivo } from "next/font/google";
import Link from "next/link";
import { AuthProvider } from "@/components/AuthProvider";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

// "wdth" lets the headings use a wider version of the same font.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

export const metadata = {
  title: { default: "BreatheSafe", template: "%s | BreatheSafe" },
  description: "Find out if the air is safe for you today.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={archivo.className}>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <AuthProvider>
          <SiteHeader />
          <div id="content" className="page" tabIndex={-1}>
            {children}
          </div>
        </AuthProvider>
        <footer className="site-footer">
          <div className="site-footer-inner">
            <div>
              <p>
                <strong>BreatheSafe</strong>
              </p>
              <p>General information only. Ask a doctor about your own health.</p>
              <p>
                Air quality data:{" "}
                <a href="https://open-meteo.com/">Open-Meteo</a>
              </p>
            </div>
            <nav aria-label="Footer">
              <Link href="/check">Check the air</Link>
              <Link href="/learn">Air quality guide</Link>
              <Link href="/about">About us</Link>
              <Link href="/privacy">Privacy</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
