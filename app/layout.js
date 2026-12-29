import localFont from "next/font/local";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import { LensProvider } from "@/components/Lens";
import { profile } from "@/data/profile";
import "./globals.css";

// Selawik is Microsoft's open-source companion to Segoe UI.
const selawik = localFont({
  src: [
    { path: "./fonts/selawik-400.woff2", weight: "400" },
    { path: "./fonts/selawik-600.woff2", weight: "600" },
    { path: "./fonts/selawik-700.woff2", weight: "700" },
  ],
  variable: "--font-selawik",
});

const martian = localFont({
  src: "./fonts/martian-mono.woff2",
  variable: "--font-martian",
  weight: "100 800",
  declarations: [{ prop: "font-stretch", value: "75% 112.5%" }],
});

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : "http://localhost:3000");

const description =
  "MB-820 certified Business Central techno-functional consultant and AL developer. SaaS implementations, AppSource products, integrations and data migration.";

export const viewport = { themeColor: "#061221", colorScheme: "dark" };

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} | Business Central Consultant & AL Developer`,
    template: `%s | ${profile.name}`,
  },
  description,
  openGraph: { type: "website", siteName: profile.name, description },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${selawik.variable} ${martian.variable}`}>
      <body>
        <LensProvider>
          <a className="skip" href="#main">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Contact />
        </LensProvider>
      </body>
    </html>
  );
}
