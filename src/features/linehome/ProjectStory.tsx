"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { ICONS, type IconKey } from "./content";
import s from "./story.module.css";

const TIP = 0.7;
const ICON_SPAN = 190;
/** 첫 화면에서 선이 스스로 그려지는 시간(ms). */
const INTRO_MS = 1500;

interface Seg {
  d: string;
  tx: number;
  ty: number;
  k: number;
  a: number;
  b: number;
}

const curve = (ax: number, ay: number, bx: number, by: number) => {
  const k = Math.max(40, (by - ay) * 0.5);
  return ` C ${ax} ${ay + k} ${bx} ${by - k} ${bx} ${by}`;
};

export interface StoryProps {
  icon: IconKey;
  label: string;
  title: string;
  status?: string;
  question: string[];
  problem: string;
  decisions: { title: string; reason: string }[];
  validation: { label: string; value: string; note?: string }[];
  result: string;
  role: string[];
  tech: string[];
  videoSrc?: string;
  videoCaption?: string;
  links?: { label: string; href: string }[];
  next: { href: string; title: string };
  /** 프로젝트 고유 버튼(도슨트 열기, 게임 실행 등) */
  action?: ReactNode;
  /** 접어 두는 전체 기록 */
  children?: ReactNode;
}

/** 상세 페이지: 홈과 같은 선 한 줄이 아이콘 → 문제 → 결정 → 검증 → 결과를 잇는다. 긴 본문은 맨 아래에 접혀 있다. */
export function ProjectStory(p: StoryProps) {
  const storyRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const lengths = useRef<number[]>([]);
  const [segs, setSegs] = useState<Seg[]>([]);

  const build = useCallback(() => {
    const story = storyRef.current;
    if (!story) return;
    const r = story.getBoundingClientRect();
    const mobile = r.width < 820;
    const cx = mobile ? 18 : r.width / 2;
    const box = (el: Element) => {
      const b = el.getBoundingClientRect();
      return { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height };
    };
    const slotEl = story.querySelector("[data-slot]");
    if (!slotEl) return;
    const slot = box(slotEl);
    const icon = ICONS[p.icon];
    const k = slot.w / 160;
    const next: Seg[] = [];

    const start = { x: cx, y: 0 };
    const entry = { x: slot.x + icon.start[0] * k, y: slot.y + icon.start[1] * k };
    next.push({ d: `M ${start.x} ${start.y}${curve(start.x, start.y, entry.x, entry.y)}`, tx: 0, ty: 0, k: 1, a: 0, b: entry.y });
    next.push({ d: icon.d, tx: slot.x, ty: slot.y, k, a: entry.y, b: entry.y + ICON_SPAN * k });

    let cur = { x: slot.x + icon.end[0] * k, y: slot.y + icon.end[1] * k };
    let d = `M ${cur.x} ${cur.y}`;
    if (mobile) {
      // 좁은 화면: 아이콘을 그린 뒤 글을 가로지르지 않도록 곧바로 왼쪽 여백으로 돌아간다.
      const back = { x: cx, y: slot.y + slot.h + 36 };
      d += curve(cur.x, cur.y, back.x, back.y);
      cur = back;
    }
    story.querySelectorAll<HTMLElement>("[data-way]").forEach((el) => {
      const b = box(el);
      // 글이 왼쪽이면 선은 오른쪽으로, 가운데 블록이면 정중앙으로 지난다.
      const bow = mobile || el.dataset.way === "center" ? 0 : (el.dataset.way === "left" ? 1 : -1) * r.width * 0.04;
      const way = { x: cx + bow, y: b.y + b.h * 0.5 };
      if (way.y <= cur.y + 40) return;
      d += curve(cur.x, cur.y, way.x, way.y);
      cur = way;
    });
    const end = { x: cx, y: r.height - 8 };
    d += curve(cur.x, cur.y, end.x, end.y);
    next.push({ d, tx: 0, ty: 0, k: 1, a: entry.y + ICON_SPAN * k, b: end.y });
    setSegs(next);
  }, [p.icon]);

  useLayoutEffect(() => {
    build();
    const story = storyRef.current;
    if (!story) return;
    const ro = new ResizeObserver(build);
    ro.observe(story);
    return () => ro.disconnect();
  }, [build]);

  useEffect(() => {
    const story = storyRef.current;
    if (!story || !segs.length) return;
    lengths.current = pathRefs.current.map((el) => (el ? el.getTotalLength() : 0));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let raf = 0;

    const update = () => {
      raf = 0;
      const intro = Math.min(1, (performance.now() - t0) / INTRO_MS);
      const ease = 1 - Math.pow(1 - intro, 3);
      const y = reduced ? Infinity : window.innerHeight * TIP * ease - story.getBoundingClientRect().top;
      let tip = 0;
      segs.forEach((seg, i) => {
        const el = pathRefs.current[i];
        if (!el) return;
        const v = Math.min(1, Math.max(0, (y - seg.a) / (seg.b - seg.a)));
        el.style.strokeDashoffset = String(1 - v);
        el.style.opacity = v > 0 ? "1" : "0";
        if (v > 0) tip = i;
      });
      const dot = dotRef.current;
      const el = pathRefs.current[tip];
      if (dot && el) {
        const seg = segs[tip];
        const v = Math.min(1, Math.max(0, (y - seg.a) / (seg.b - seg.a)));
        const pt = el.getPointAtLength(v * lengths.current[tip]);
        dot.setAttribute("transform", `translate(${pt.x * seg.k + seg.tx} ${pt.y * seg.k + seg.ty})`);
        dot.style.opacity = reduced ? "0" : "1";
      }
      if (intro < 1 && !reduced) raf = requestAnimationFrame(update);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [segs]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).dataset.in = "1";
          io.unobserve(e.target);
        }),
      { threshold: 0.25 },
    );
    storyRef.current?.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={s.root}>
      <div className={s.story} ref={storyRef}>
        <svg className={s.line} aria-hidden>
          {segs.map((seg, i) => (
            <path
              key={i}
              ref={(el) => {
                pathRefs.current[i] = el;
              }}
              d={seg.d}
              pathLength={1}
              transform={seg.tx || seg.ty ? `translate(${seg.tx} ${seg.ty}) scale(${seg.k})` : undefined}
              strokeWidth={1.6 / seg.k}
            />
          ))}
          <g ref={dotRef} className={s.tip}>
            <circle r="9" className={s.halo} />
            <circle r="4" />
          </g>
        </svg>

        <section className={`${s.beat} ${s.hero}`} data-side="left">
          <div className={s.text}>
            <Link href="/#projects" className={s.back}>
              ← 프로젝트
            </Link>
            <p className={s.mono}>
              {p.label} · {p.title}
            </p>
            <h1>
              {p.question.map((line) => (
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
            <p className={s.mono}>01 · 문제</p>
            <p className={s.lead}>{p.problem}</p>
          </div>
        </section>

        <section className={s.beat} data-side="left">
          <div className={s.text} data-way="left" data-reveal>
            <p className={s.mono}>02 · 결정</p>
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
        </section>

        {p.videoSrc && (
          <section className={`${s.beat} ${s.media}`}>
            <figure data-way="center" data-reveal>
              <video src={p.videoSrc} controls preload="none" playsInline />
              {p.videoCaption && <figcaption className={s.mono}>{p.videoCaption}</figcaption>}
            </figure>
          </section>
        )}

        <section className={s.beat} data-side="right">
          <div className={s.text} data-way="right" data-reveal>
            <p className={s.mono}>03 · 검증</p>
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
        </section>

        <section className={s.beat} data-side="left">
          <div className={s.text} data-way="left" data-reveal>
            <p className={s.mono}>04 · 결과</p>
            <p className={s.lead}>{p.result}</p>
            <ul className={s.role}>
              {p.role.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            {(p.action || p.links?.length) && (
              <div className={s.actions}>
                {p.action}
                {p.links?.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={s.read}>
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
        <div className={s.tail} />
      </div>

      <section className={s.after}>
        <ul className={s.tech}>
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {p.children && (
          <details className={s.full}>
            <summary>자세한 기록 펼치기</summary>
            <div className={s.fullBody}>{p.children}</div>
          </details>
        )}
        <Link href={p.next.href} className={s.next}>
          <span className={s.mono}>다음 프로젝트</span>
          <strong>{p.next.title} →</strong>
        </Link>
      </section>
    </div>
  );
}
