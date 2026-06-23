import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ProgressRail } from "@/src/features/interactive-note/components/progress-rail";
import { AppShell } from "@/src/shared/components/layout/app-shell";
import content from "@/src/features/interactive-note/content/content.json";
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
  title: content.meta.title,
  description: content.meta.subtitle,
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
      <body className="min-h-full">
        <AppShell sidebar={<ProgressRail />}>{children}</AppShell>
      </body>
    </html>
  );
}
