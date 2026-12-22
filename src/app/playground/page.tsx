import type { Metadata } from "next";
import Link from "next/link";
import { PaperHeader } from "@/components/ui/PaperHeader";
import { StoryShell } from "@/features/linehome/StoryShell";
import s from "@/features/linehome/story.module.css";
import { CrimeSceneDevlog } from "@/features/playground/CrimeSceneDevlog";
import { CrimeSceneLaunchButton } from "@/features/playground/CrimeSceneLaunchButton";

export const metadata: Metadata = {
  title: "Crime Scene Playground",
  description:
    "3D 공간을 탐색하고 단서를 모아 AI 용의자를 심문한 뒤 최종 추리를 완성하는 웹 크라임씬.",
};

const investigationBeats = [
  {
    title: "현장을 탐색합니다",
    body: "3D 공간을 직접 걸으며 사건의 조각을 수집합니다.",
  },
  {
    title: "용의자를 심문합니다",
    body: "선택지 없이, 자신의 문장으로 질문합니다.",
  },
  {
    title: "증거를 제시합니다",
    body: "단서를 주장과 연결해 진술의 모순을 좁힙니다.",
  },
  {
    title: "마지막 추리를 완성합니다",
    body: "범인을 지목하고 사건의 결말을 확인합니다.",
  },
] as const;

/** Playground (3차 리메이크): 선이 돋보기를 그리고 수사 4단계를 지난다. 개발 기록은 접어 둔다. */
export default function PlaygroundPage() {
  return (
    <main className="paper">
      <PaperHeader />
      <div className={s.root}>
        <StoryShell icon="crime">
          <section className={`${s.beat} ${s.hero}`} data-side="left">
            <div className={s.text}>
              <p className={s.mono}>PLAYGROUND</p>
              <h1>
                <span>현장을 걷고,</span>
                <span>의심을 증명하세요.</span>
              </h1>
              <div className={s.actions}>
                <CrimeSceneLaunchButton />
                <Link href="/projects/crime-scene" className={s.read}>
                  프로젝트 보기 →
                </Link>
              </div>
            </div>
            <div className={s.slotWrap}>
              <div className={s.slot} data-slot />
            </div>
          </section>

          <section className={s.beat} data-side="right">
            <div className={s.text} data-way="right" data-reveal>
              <p className={s.mono}>Crime Scene · Case 100</p>
              <p className={s.lead}>
                3D 사건 현장을 탐색하고, 용의자에게 자유롭게 AI 심문을
                이어가세요.
              </p>
              <ol className={s.decisions}>
                {investigationBeats.map((beat, i) => (
                  <li key={beat.title}>
                    <details>
                      <summary>
                        <em>{String(i + 1).padStart(2, "0")}</em>
                        {beat.title}
                      </summary>
                      <p>{beat.body}</p>
                    </details>
                  </li>
                ))}
              </ol>
            </div>
          </section>
          <div className={s.tail} />
        </StoryShell>

        <section className={s.after}>
          <details className={s.full}>
            <summary>개발 기록 펼치기</summary>
            <div className={s.fullBody}>
              <div className="rounded-[32px] bg-[#0B1120] px-6 pb-16 text-white md:px-12">
                <CrimeSceneDevlog />
              </div>
            </div>
          </details>
        </section>
      </div>
    </main>
  );
}
