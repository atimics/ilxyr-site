import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ??
  "https://atimics.github.io/ilxyr-site";
const baseUrl = new URL(siteUrl);
const title = "ilXyr Experiments — Run the claim. Keep the evidence.";
const description =
  "The public guide to ilXyr experiments, including the grounded Zero Q2.2-R one-go/two-no-go decision and the next forward research gate.";
const image = new URL(
  `${baseUrl.pathname.replace(/\/$/, "")}/og-experiments-v2.png`,
  baseUrl.origin,
).toString();

export const metadata: Metadata = {
  metadataBase: baseUrl,
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: baseUrl,
    siteName: "ilXyr",
    images: [{ url: image, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
