import "./globals.css";

export const metadata = {
  title: "BreatheSafe",
  description: "Find out if the air is safe for you today.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <span className="logo">
            {/* Empty alt: the name is already written next to the icon. */}
            <img src="/icon.svg" alt="" width="32" height="32" />
            BreatheSafe
          </span>
        </header>
        {children}
        <footer className="site-footer">
          <p>General information only. Ask a doctor about your own health.</p>
          <p>
            Live air quality data: <a href="https://open-meteo.com/">Open-Meteo</a>
          </p>
        </footer>
      </body>
    </html>
  );
}
