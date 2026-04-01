import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import PublicShell from "@/components/common/PublicShell";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Paymoola Sree Puliyambilli Vishnumaya Bhadrakali Devasthanam | Sacred Divine Sanctuary",
  description:
    "Paymoola Sree Puliyambilli Vishnumaya Bhadrakali Devasthanam is a Sacred Divine Sanctuary located in the forest foothills of Wayanad Brahmagiri Hills, dedicated to Lord Vishnumaya and Goddess Bhadrakali.",
  keywords: [
    "Paymoola Devasthanam",
    "Vishnumaya",
    "Bhadrakali",
    "Wayanad temple",
    "Kerala temple",
    "Hindu temple",
    "Bavali",
    "Brahmagiri Hills",
  ],
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-white text-gray-900 antialiased">
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
