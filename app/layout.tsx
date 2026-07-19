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
  "https://ilxyr-research.rati-ai.chatgpt.site";
const baseUrl = new URL(siteUrl);
const title = "ilXyr — Fund uncertainty. Settle in evidence.";
const description =
  "A cloud-agnostic research control plane for human and model collaborators, built around immutable experiment contracts and tamper-evident evidence.";
const image = new URL(`${baseUrl.pathname.replace(/\/$/, "")}/og.png`, baseUrl.origin).toString();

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
