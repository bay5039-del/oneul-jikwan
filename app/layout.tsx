import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "오늘직관 - KBO 직관과 원정 준비 가이드",
    template: "%s | 오늘직관"
  },
  description: "KBO 직관과 원정 준비를 위한 모바일 우선 가이드 플랫폼",
  metadataBase: new URL("https://oneul-jikgwan.vercel.app"),
  openGraph: {
    title: "오늘직관",
    description: "KBO 직관과 원정 준비를 위한 가이드 플랫폼",
    siteName: "오늘직관",
    locale: "ko_KR",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-xl font-black tracking-tight text-night">
            오늘직관
          </Link>
          <span className="rounded-full border border-green-800/15 bg-white/80 px-3 py-1 text-xs font-bold text-grass shadow-sm">
            KBO 원정 가이드
          </span>
        </header>
        {children}
        <footer className="mx-auto mt-12 flex w-full max-w-5xl flex-col gap-1 border-t border-slate-200 px-4 py-8 text-sm text-slate-500 sm:px-6">
          <strong className="text-night">오늘직관</strong>
          <span>KBO 직관과 원정 준비를 위한 모바일 우선 가이드 플랫폼</span>
        </footer>
      </body>
    </html>
  );
}
