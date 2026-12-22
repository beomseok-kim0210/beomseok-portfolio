import type { Metadata } from "next";
import Link from "next/link";
import { AboutFull } from "@/components/about/AboutFull";
import { PaperHeader } from "@/components/ui/PaperHeader";
import { ProfileImage } from "@/components/ui/ProfileImage";
import {
  aboutAwards,
  aboutFocusAreas,
  aboutIntroduction,
  aboutJourney,
  aboutSnapshot,
} from "@/data/about";
import { contact } from "@/features/linehome/content";
import { StoryShell } from "@/features/linehome/StoryShell";
import s from "@/features/linehome/story.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "데이터와 AI 판단을 시스템 행동으로 연결하는 AI Product Engineer 김범석의 소개와 역량입니다.",
};

/** 한눈에 볼 숫자 4개. 나머지는 접힌 기록 안에 있다. */
const GLANCE = [
  "Digital Docent Hit@5",
  "KORAIL 무인 완성 영상",
  "행가래 mAP50 · Model Eval",
  "SSAFY Project Competition",
];

/** About (3차 리메이크): 선 한 줄을 따라 소개 → 여정 → 숫자 → 집중 분야 → 수상. 긴 본문은 접어 둔다. */
export default function AboutPage() {
  const intro = aboutIntroduction.split(". ")[0] + ".";
  const glance = aboutSnapshot.filter((item) => GLANCE.includes(item.label));

  return (
    <main className="paper">
      <PaperHeader />
      <div className={s.root}>
        <StoryShell>
          <section className={`${s.beat} ${s.hero}`} data-side="left">
            <div className={s.text}>
              <p className={s.mono}>About · Kim Beomseok · Seoul</p>
              <h1>
                <span>데이터에서 판단을 거쳐</span>
                <span>행동까지 연결합니다.</span>
              </h1>
              <p className={s.status}>AI Product Engineer</p>
            </div>
            <div className={s.slotWrap}>
              <div className={s.photo}>
                <ProfileImage
                  src="/images/profile/beomseok-main.jpg"
                  alt="김범석 프로필 사진"
                />
              </div>
            </div>
          </section>

          <section className={s.beat} data-side="right">
            <div className={s.text} data-way="right" data-reveal>
              <p className={s.mono}>01 · 소개</p>
              <p className={s.lead}>{intro}</p>
            </div>
          </section>

          <section className={s.beat} data-side="left">
            <div className={s.text} data-way="left" data-reveal>
              <p className={s.mono}>02 · 여정</p>
              <ol className={s.decisions}>
                {aboutJourney.map((item) => (
                  <li key={item.step}>
                    <details>
                      <summary>
                        <em>{item.year}</em>
                        {item.title}
                      </summary>
                      <p>
                        {item.groups
                          .map((group) => group.items.join(", "))
                          .join(" · ")}
                      </p>
                    </details>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className={s.beat} data-side="right">
            <div className={s.text} data-way="right" data-reveal>
              <p className={s.mono}>03 · 숫자</p>
              <dl className={s.numbers}>
                {glance.map((item) => (
                  <div key={item.label}>
                    <dt>{item.value}</dt>
                    <dd>{item.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className={s.beat} data-side="left">
            <div className={s.text} data-way="left" data-reveal>
              <p className={s.mono}>04 · 집중하는 것</p>
              <ol className={s.decisions}>
                {aboutFocusAreas.map((area, i) => (
                  <li key={area.title}>
                    <details>
                      <summary>
                        <em>{String(i + 1).padStart(2, "0")}</em>
                        {area.title}
                      </summary>
                      <p>
                        {area.description} {area.projects.join(" · ")}
                      </p>
                    </details>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className={s.beat} data-side="right">
            <div className={s.text} data-way="right" data-reveal>
              <p className={s.mono}>05 · 수상</p>
              <ul className={s.awards}>
                {aboutAwards.map((award) => (
                  <li key={award.title}>
                    <strong>{award.title}</strong>
                    <span>{award.description}</span>
                  </li>
                ))}
              </ul>
              <div className={s.actions}>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className={s.read}
                >
                  GitHub ↗
                </a>
                <a href={`mailto:${contact.email}`} className={s.read}>
                  {contact.email}
                </a>
              </div>
            </div>
          </section>
          <div className={s.tail} />
        </StoryShell>

        <section className={s.after}>
          <details className={s.full}>
            <summary>자세한 기록 펼치기</summary>
            <div className={s.fullBody}>
              <AboutFull />
            </div>
          </details>
          <Link href="/#projects" className={s.next}>
            <span className={s.mono}>다음</span>
            <strong>프로젝트 보기 →</strong>
          </Link>
        </section>
      </div>
    </main>
  );
}
