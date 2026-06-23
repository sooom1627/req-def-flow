import { NOTE_META } from "@/src/features/interactive-note/content/note-meta";
import { DesktopOnlyGate } from "@/src/shared/components/layout/desktop-only-gate";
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

export const metadata: Metadata = {
  title: `${NOTE_META.productName} — ${NOTE_META.title}`,
  description: NOTE_META.subtitle,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full overflow-hidden">
        <DesktopOnlyGate>{children}</DesktopOnlyGate>
      </body>
    </html>
  );
}
