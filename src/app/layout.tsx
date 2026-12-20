import type { Metadata, Viewport } from "next";
import { Courier_Prime, League_Gothic, Yellowtail } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { site } from "@/content/site";
import "./globals.css";

/** Typewriter body text. */
const body = Courier_Prime({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
});
/** Tall condensed display headings. */
const display = League_Gothic({
  variable: "--font-display-face",
  subsets: ["latin"],
});
/** Hand-signed wordmark only. */
const script = Yellowtail({
  variable: "--font-script-face",
  subsets: ["latin"],
  weight: "400",
});

const title = `${site.name}: AI Automation Engineer`;

export const metadata: Metadata = {
  // Set site.url after deploying so Open Graph image URLs are absolute.
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    title,
    description: site.description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#e7e7d6",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      id="top"
      className={`${body.variable} ${display.variable} ${script.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-bg text-fg antialiased">
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
