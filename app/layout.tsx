import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const headline = localFont({
  src: "./fonts/BricolageGrotesque-Variable.woff2",
  variable: "--font-headline",
  weight: "200 800",
  display: "swap",
});

const text = localFont({
  src: [
    { path: "./fonts/IBMPlexSans-Variable.woff2", style: "normal" },
    { path: "./fonts/IBMPlexSans-Italic-Variable.woff2", style: "italic" },
  ],
  variable: "--font-text",
  weight: "100 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.headline,
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: site.headline,
    type: "website",
    locale: "en_US",
  },
};

// Sets the theme before the page paints, so there is no flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${headline.variable} ${text.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-paper focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
