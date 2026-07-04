import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JustBuy — Feel the Buy",
  description:
    "A virtual experience that lets you enjoy the simple feeling of pressing BUY without spending money.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <a href="/" className="site-logo">
            JustBuy
          </a>
        </header>
        <main className="site-main">{children}</main>
      </body>
    </html>
  );
}
