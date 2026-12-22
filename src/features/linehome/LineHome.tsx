"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { aboutIntroduction, aboutProfile } from "@/data/about";
import { chapters, contact, ICONS, railCards } from "./content";
import s from "./linehome.module.css";
import { Viz } from "./Viz";

/** 선 끝이 머무는 화면 높이 비율. */
const TIP = 0.7;
/** 아이콘 하나를 그리는 데 쓰는 스크롤 길이(px). */
const ICON_SPAN = 190;

interface Seg {
  d: string;
  tx: number;
  ty: number;
  /** 아이콘 확대 배율 (연결 곡선은 1) */
  k: number;
  /** 이 구간이 그려지는 스크롤 범위 (story 기준 y) */
  a: number;
  b: number;
}

const curve = (ax: number, ay: number, bx: number, by: number) => {
  const k = Math.max(40, (by - ay) * 0.5);
  return ` C ${ax} ${ay + k} ${bx} ${by - k} ${bx} ${by}`;
};

const PROFILE_ROWS = ["Role", "Location", "Training", "Interests", "Current Focus"];

export function LineHome() {
  const storyRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const lengths = useRef<number[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLElement>(null);

  const [segs, setSegs] = useState<Seg[]>([]);
  const [active, setActive] = useState(-1);
  const [railIndex, setRailIndex] = useState(0);
  const [counts, setCounts] = useState<[number, number]>([0, 0]);

  /** 레이아웃을 재서 선 한 줄(연결 곡선 + 아이콘)을 다시 만든다. */
  const build = useCallback(() => {
    const story = storyRef.current;
    const hint = hintRef.current;
    if (!story || !hint) return;
    const r = story.getBoundingClientRect();
    const mobile = r.width < 820;
    const cx = mobile ? 18 : r.width / 2;
    const box = (el: Element) => {
      const b = el.getBoundingClientRect();
      return { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height };
    };

    const h = box(hint);
    let cur = { x: mobile ? cx : h.x + h.w / 2, y: h.y + h.h + 10 };
    let from = cur.y;
    const next: Seg[] = [];

    chapters.forEach((c, i) => {
      const metricEl = story.querySelector(`[data-metric="${i}"]`);
      const slotEl = story.querySelector(`[data-slot="${i}"]`);
      if (!metricEl || !slotEl) return;
      const m = box(metricEl);
      const slot = box(slotEl);
      const icon = ICONS[c.icon];
      const k = slot.w / 160;
      // 수치 블록 옆을 지날 때는 글 반대쪽으로 살짝 휜다.
      const bow = mobile ? 0 : (i % 2 ? -1 : 1) * r.width * 0.035;
      const way = { x: cx + bow, y: m.y + m.h * 0.5 };
      const entry = { x: slot.x + icon.start[0] * k, y: slot.y + icon.start[1] * k };
      next.push({
        d: `M ${cur.x} ${cur.y}${curve(cur.x, cur.y, way.x, way.y)}${curve(way.x, way.y, entry.x, entry.y)}`,
        tx: 0,
        ty: 0,
        k: 1,
        a: from,
        b: entry.y,
      });
      next.push({ d: icon.d, tx: slot.x, ty: slot.y, k, a: entry.y, b: entry.y + ICON_SPAN * k });
      cur = { x: slot.x + icon.end[0] * k, y: slot.y + icon.end[1] * k };
      from = entry.y + ICON_SPAN * k;
    });

    const end = { x: mobile ? cx : r.width / 2, y: r.height - 24 };
    next.push({ d: `M ${cur.x} ${cur.y}${curve(cur.x, cur.y, end.x, end.y)}`, tx: 0, ty: 0, k: 1, a: from, b: end.y });
    setSegs(next);
  }, []);

  useLayoutEffect(() => {
    build();
    const story = storyRef.current;
    if (!story) return;
    const ro = new ResizeObserver(build);
    ro.observe(story);
    return () => ro.disconnect();
  }, [build]);

  /** 스크롤 → 선이 그려진 정도, 끝점 위치, 현재 챕터. */
  useEffect(() => {
    const story = storyRef.current;
    if (!story || !segs.length) return;
    lengths.current = pathRefs.current.map((p) => (p ? p.getTotalLength() : 0));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const articles = Array.from(story.querySelectorAll<HTMLElement>("[data-chapter]"));
    let raf = 0;

    const update = () => {
      raf = 0;
      const top = story.getBoundingClientRect().top;
      const y = reduced ? Infinity : window.innerHeight * TIP - top;
      let tip = 0;
      segs.forEach((seg, i) => {
        const el = pathRefs.current[i];
        if (!el) return;
        const p = Math.min(1, Math.max(0, (y - seg.a) / (seg.b - seg.a)));
        el.style.strokeDashoffset = String(1 - p);
        el.style.opacity = p > 0 ? "1" : "0";
        if (p > 0) tip = i;
      });
      const dot = dotRef.current;
      const el = pathRefs.current[tip];
      if (dot && el) {
        const seg = segs[tip];
        const p = Math.min(1, Math.max(0, (y - seg.a) / (seg.b - seg.a)));
        const pt = el.getPointAtLength(p * lengths.current[tip]);
        dot.setAttribute("transform", `translate(${pt.x * seg.k + seg.tx} ${pt.y * seg.k + seg.ty})`);
        dot.style.opacity = reduced ? "0" : "1";
      }
      const mid = window.innerHeight * 0.5;
      let now = -1;
      articles.forEach((a, i) => {
        if (a.getBoundingClientRect().top < mid) now = i;
      });
      if (story.getBoundingClientRect().bottom < mid) now = chapters.length;
      setActive(now);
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

  /** 글 블록 등장 + 숫자 카운트업. */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets: [number, number] = [railCards.length, 3];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).dataset.in = "1";
          io.unobserve(e.target);
          if (e.target !== statsRef.current) return;
          if (reduced) return setCounts(targets);
          const t0 = performance.now();
          const tick = (t: number) => {
            const k = Math.min(1, (t - t0) / 900);
            const ease = 1 - Math.pow(1 - k, 3);
            setCounts([Math.round(targets[0] * ease), Math.round(targets[1] * ease)]);
            if (k < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.3 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const onRailScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 20;
    setRailIndex(Math.min(railCards.length - 1, Math.round(rail.scrollLeft / step)));
  };
  const railBy = (dir: number) => {
    const rail = railRef.current;
    const card = rail?.firstElementChild as HTMLElement | null;
    if (rail && card) rail.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <main className={s.root} id="top">
      <header className={s.top}>
        <a href="#top" className={s.pill}>
          <span className={s.mark} aria-hidden />
          김범석 · AI Product Engineer
        </a>
        <button type="button" className={s.pill} onClick={() => dialogRef.current?.showModal()}>
          About
        </button>
      </header>

      <dialog
        ref={dialogRef}
        className={s.about}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className={s.aboutInner}>
          <button type="button" className={s.close} onClick={() => dialogRef.current?.close()} aria-label="닫기">
            ✕
          </button>
          <p className={s.mono}>ABOUT</p>
          <h2>김범석</h2>
          <p className={s.aboutLead}>{aboutIntroduction}</p>
          <dl className={s.profile}>
            {aboutProfile
              .filter((row) => PROFILE_ROWS.includes(row.label))
              .map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value.join(" · ")}</dd>
                </div>
              ))}
          </dl>
          <p className={s.aboutLinks}>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <Link href="/about">자세한 소개 ↗</Link>
          </p>
        </div>
      </dialog>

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

        <section className={s.hero}>
          <h1>
            데이터가 판단을 거쳐 <em>행동이 되기까지.</em>
          </h1>
          <p className={s.hint} ref={hintRef}>
            Scroll
          </p>
        </section>

        {chapters.map((c, i) => (
          <article key={c.id} data-chapter data-side={i % 2 ? "right" : "left"} className={s.chapter}>
            <div className={s.beat}>
              <div className={s.metric} data-metric={i} data-reveal>
                <h2>
                  {c.metric[0]}
                  <em>{c.metric[1]}</em>
                  {c.metric[2]}
                </h2>
                <Viz kind={c.viz} />
                <p className={s.source}>{c.source}</p>
              </div>
            </div>
            <div className={s.beat}>
              <div className={s.statement} data-reveal>
                <h3>{c.statement}</h3>
                <p className={s.byline}>{c.byline}</p>
                <div className={s.chapterEnd}>
                  <p className={s.mono}>
                    {pad(i + 1)} / {pad(chapters.length)} · {c.name} 이야기는 여기까지
                  </p>
                  <Link href={c.href} className={s.cta}>
                    <span>{c.name} 자세히 보기</span>
                    <i aria-hidden>→</i>
                  </Link>
                </div>
              </div>
              <div className={s.slotWrap}>
                <div className={s.slot} data-slot={i} />
              </div>
            </div>
          </article>
        ))}
        <div className={s.tail} />
      </div>

      <section className={s.stats} ref={statsRef} data-reveal>
        <p className={s.big}>
          <em>{counts[0]}</em>개 프로젝트. <em>{counts[1]}</em>번의 수상.
        </p>
        <p className={s.statsSub}>KORAIL 안전교육 영상 최우수상 · 행가래 SSAFY 프로젝트 대회 1위 · Wedding Dress AI 최우수상</p>
        <button type="button" className={s.read} onClick={() => dialogRef.current?.showModal()}>
          소개 보기 ↗
        </button>
      </section>

      <section className={s.work} id="projects">
        <div className={s.workHead}>
          <p className={s.mono}>PROJECTS</p>
          <p className={s.mono}>
            <button type="button" onClick={() => railBy(-1)} aria-label="이전 프로젝트">
              ←
            </button>
            {pad(railIndex + 1)} / {pad(railCards.length)}
            <button type="button" onClick={() => railBy(1)} aria-label="다음 프로젝트">
              →
            </button>
          </p>
        </div>
        <div className={s.rail} ref={railRef} onScroll={onRailScroll}>
          {railCards.map((p, i) => (
            <Link key={p.slug} href={p.href} className={s.card}>
              <span className={s.cardArt}>
                <svg viewBox="0 0 160 160" aria-hidden>
                  <path d={ICONS[p.icon].d} />
                </svg>
              </span>
              <span className={s.mono}>
                {pad(i + 1)} · {p.status}
              </span>
              <span className={s.cardName}>{p.name} ↗</span>
              <span className={s.cardLine}>{p.oneLiner}</span>
            </Link>
          ))}
        </div>
      </section>

      <footer className={s.foot}>
        <span>© 2026 KIM BEOMSEOK</span>
        <span className={s.footLinks}>
          <Link href="/knowledge">KNOWLEDGE</Link>
          <Link href="/playground">PLAYGROUND</Link>
          <Link href="/about">ABOUT</Link>
          <Link href="/archive" prefetch={false}>
            이전 버전 · 3D ↗
          </Link>
          <a href={contact.github} target="_blank" rel="noreferrer">
            GITHUB ↗
          </a>
        </span>
      </footer>

      <nav className={s.ticks} aria-hidden data-show={active >= 0 ? "1" : undefined}>
        {[...chapters, null].map((_, i) => (
          <i key={i} data-on={i === active ? "1" : undefined} />
        ))}
      </nav>
    </main>
  );
}
