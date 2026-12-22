"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import type { IconKey } from "./content";
import { StoryShell } from "./StoryShell";
import s from "./story.module.css";

export interface StoryProps {
  icon: IconKey;
  label: string;
  title: string;
  status?: string;
  /** 이 프로젝트로 하고 싶은 말. 마지막 줄이 강조색. */
  claim: string[];
  problem: string;
  move: string;
  proof: { value: string; label: string };
  mine: string;
  decisions: { title: string; reason: string }[];
  validation: { label: string; value: string; note?: string }[];
  role: string[];
  tech: string[];
  videoSrc?: string;
  /** 영상 자리에 대신 넣는 프로젝트 고유 블록 */
  media?: ReactNode;
  links?: { label: string; href: string }[];
  next: { href: string; title: string };
  /** 프로젝트 고유 버튼(도슨트 열기, 게임 실행 등) */
  action?: ReactNode;
  /** 접어 두는 전체 기록 */
  children?: ReactNode;
}

/**
 * 상세 페이지: 한 프로젝트 = 한 메시지.
 * 선 한 줄이 주장 → 문제 → 한 수 → 증거 하나 → 내 몫을 잇고,
 * 결정 이유·검증 수치·기술 목록·긴 본문은 전부 맨 아래에 접혀 있다.
 */
export function ProjectStory(p: StoryProps) {
  return (
    <div className={s.root}>
      <StoryShell icon={p.icon}>
        <section className={`${s.beat} ${s.hero}`} data-side="left">
          <div className={s.text}>
            <Link href="/#projects" className={s.back}>
              ← 프로젝트
            </Link>
            <p className={s.mono}>
              {p.label} · {p.title}
            </p>
            <h1>
              {p.claim.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </h1>
            {p.status && <p className={s.status}>{p.status}</p>}
          </div>
          <div className={s.slotWrap}>
            <div className={s.slot} data-slot />
          </div>
        </section>

        <section className={s.beat} data-side="right">
          <div className={s.text} data-way="right" data-reveal>
            <p className={s.mono}>문제</p>
            <p className={s.lead}>{p.problem}</p>
          </div>
        </section>

        <section className={s.beat} data-side="left">
          <div className={s.text} data-way="left" data-reveal>
            <p className={s.mono}>한 수</p>
            <p className={s.lead}>{p.move}</p>
          </div>
        </section>

        {p.media ? (
          <section className={`${s.beat} ${s.media}`}>{p.media}</section>
        ) : p.videoSrc && (
          <section className={`${s.beat} ${s.media}`}>
            <figure data-way="center" data-reveal>
              <video src={p.videoSrc} controls preload="none" playsInline />
            </figure>
          </section>
        )}

        <section className={s.beat} data-side="right">
          <div className={s.text} data-way="right" data-reveal>
            <p className={s.mono}>증거</p>
            <p className={s.proof}>{p.proof.value}</p>
            <p className={s.proofLabel}>{p.proof.label}</p>
          </div>
        </section>

        <section className={s.beat} data-side="left">
          <div className={s.text} data-way="left" data-reveal>
            <p className={s.mono}>내 몫</p>
            <p className={s.lead}>{p.mine}</p>
            {(p.action || p.links?.length) && (
              <div className={s.actions}>
                {p.action}
                {p.links?.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className={s.read}
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
        <div className={s.tail} />
      </StoryShell>

      <section className={s.after}>
        <details className={s.full}>
          <summary>자세한 기록 펼치기</summary>
          <div className={s.fullBody}>
            <div className={s.record}>
              {p.decisions.length > 0 && (
                <div>
                  <p className={s.mono}>결정과 이유</p>
                  <ol className={s.decisions}>
                    {p.decisions.map((d, i) => (
                      <li key={d.title}>
                        <details>
                          <summary>
                            <em>{String(i + 1).padStart(2, "0")}</em>
                            {d.title}
                          </summary>
                          <p>{d.reason}</p>
                        </details>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {p.validation.length > 0 && (
                <div>
                  <p className={s.mono}>검증</p>
                  <dl className={s.numbers}>
                    {p.validation.map((v) => (
                      <div key={v.label}>
                        <dt>{v.value}</dt>
                        <dd>
                          {v.label}
                          {v.note && <small>{v.note}</small>}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              <div>
                <p className={s.mono}>맡은 일</p>
                <ul className={s.role}>
                  {p.role.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <ul className={s.tech}>
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
            {p.children}
          </div>
        </details>
        <Link href={p.next.href} className={s.next}>
          <span className={s.mono}>다음 프로젝트</span>
          <strong>{p.next.title} →</strong>
        </Link>
      </section>
    </div>
  );
}
