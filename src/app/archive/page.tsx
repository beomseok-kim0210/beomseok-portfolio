import type { Metadata } from "next";

import { HeroSection } from "@/components/sections/Hero/HeroSection";
import { HomeWorlds } from "@/components/sections/HomeWorlds";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { navItems } from "@/data/navigation";

export const metadata: Metadata = {
  title: "3D Portfolio (이전 버전)",
  description: "3D 세계관으로 구성했던 이전 버전 포트폴리오의 보관 전시입니다.",
  robots: { index: false },
};

/** 보관 전시: 2차 리메이크의 3D 홈(프로젝트 여정 목차 + 개인 갤러리 + 출구 Contact). 새 홈은 src/features/linehome. */
export default function Archive() {
  return (
    <main>
      <SiteHeader items={navItems} />
      <HeroSection />
      <HomeWorlds />
    </main>
  );
}
