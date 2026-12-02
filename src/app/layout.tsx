import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AuthSessionProvider } from "@/components/session-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { getAccentColor, getCountry } from "@/lib/country";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const country = getCountry();

export const metadata: Metadata = {
  title: {
    default: `${country.name} AI Government Portal`,
    template: `%s · ${country.name} Gov`,
  },
  description: `${country.tagline} — official demo portal for ${country.officialName}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const accent = getAccentColor();

  return (
    <html lang="en" suppressHydrationWarning style={{ ["--accent" as string]: accent }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AuthSessionProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </AuthSessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}