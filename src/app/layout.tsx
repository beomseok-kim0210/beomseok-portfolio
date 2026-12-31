import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { DOCENT_ROUTES } from "@/features/docent/docentRoutes";
import { GlobalDocentGate } from "@/features/docent/GlobalDocentGate";

// 영문 디스플레이 폰트. 한글은 --font-display 스택의 Pretendard로 폴백된다.
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAFAFA",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://beomseok-portfolio.vercel.app"),
  title: {
    default: "Kim Beom Seok | AI Product Engineer",
    template: "%s | Kim Beom Seok",
  },
  description:
    "데이터에서 AI 판단, 시스템 행동까지 연결하는 AI Product Engineer 포트폴리오 — Hybrid RAG, AI Agent, AI coding orchestration, Computer Vision.",
  keywords: [
    "Kim Beom Seok",
    "AI Product Engineer",
    "AI Engineer",
    "Portfolio",
    "RAG",
    "AI Agent",
    "Computer Vision",
  ],
  authors: [{ name: "Kim Beom Seok" }],
  openGraph: {
    title: "Kim Beom Seok | AI Product Engineer",
    description:
      "데이터에서 AI 판단, 시스템 행동까지 연결하는 구조를 설계하고 배포합니다.",
    type: "website",
    locale: "ko_KR",
    siteName: "Kim Beom Seok Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kim Beom Seok | AI Product Engineer",
    description:
      "데이터에서 AI 판단, 시스템 행동까지 연결하는 구조를 설계하고 배포합니다.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={display.variable} suppressHydrationWarning>
      <head>
        {/* 한글 본문 폰트. 동적 서브셋 CSS는 CDN에서, 글리프는 쓰이는 범위만 받는다. */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css"
        />
        {/* Docent view before first paint (same rule as globalDocentState): the floating docent's
            reserved overlay is known up front, so layouts that avoid it never shift (CLS). */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(${JSON.stringify(DOCENT_ROUTES)}.indexOf(location.pathname)<0)throw 0;var v=localStorage.getItem("portfolio:ai-docent:view-state");if(v==="expanded")v="docked";if(v!=="minimized"&&v!=="docked"&&v!=="fullscreen")v=innerWidth>=1280?"docked":"minimized";document.documentElement.dataset.globalDocentView=v}catch(e){}` }} />
      </head>
      <body>
        <SmoothScroll />
        <div className="global-docent-layout" data-global-docent-layout>
          {children}
        </div>
        <GlobalDocentGate />
      </body>
    </html>
  );
}
