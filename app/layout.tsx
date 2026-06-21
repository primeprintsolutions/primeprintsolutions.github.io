import type { Metadata } from "next";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";

const siteUrl = "https://www.primeprintsolutions.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Prime Print Solutions | ID Cards, Badges & Printing for Schools & Businesses in Delhi NCR",
    template: "%s | Prime Print Solutions",
  },
  description:
    "Prime Print Solutions provides professional ID cards, badges, lanyards, visitor passes and printing solutions for schools and corporate offices across Delhi NCR. Fast turnaround, quality materials, reliable service.",
  keywords: [
    "ID card printing Delhi NCR",
    "school ID cards",
    "employee ID cards",
    "visitor passes",
    "corporate badges",
    "PVC card printing",
    "lanyards Delhi",
    "school badges printing",
    "certificate printing",
  ],
  authors: [{ name: "Prime Print Solutions" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Prime Print Solutions",
    title: "Prime Print Solutions | ID Cards, Badges & Printing for Schools & Businesses",
    description:
      "Professional ID cards, badges, lanyards, visitor passes and printing solutions for schools and corporate offices across Delhi NCR.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Print Solutions | ID Cards, Badges & Printing Solutions",
    description:
      "Professional identity and printing solutions for schools and businesses in Delhi NCR. Fast turnaround, reliable service.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className="antialiased bg-white text-[var(--color-primary)]">
        {children}
      </body>
    </html>
  );
}
