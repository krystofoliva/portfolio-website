import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://krystofoliva.com"),
  title: {
    default: "Krystof Oliva — Full-Stack Software Engineer",
    template: "%s · Krystof Oliva",
  },
  description:
    "Full-Stack Software Engineer based in Prague. 2+ years shipping production web apps, internal tools, and AI integrations.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://krystofoliva.com",
    title: "Krystof Oliva — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer based in Prague. 2+ years shipping production web apps, internal tools, and AI integrations.",
    siteName: "krystofoliva.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krystof Oliva — Full-Stack Software Engineer",
    description: "Full-Stack Software Engineer based in Prague.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
