"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { ICONS, WIDE_SHAPES, type IconKey } from "./content";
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

/**
 * 선 한 줄이 흐르는 본문 틀. 안쪽의 [data-slot](아이콘 자리, 선택), [data-shape](선이 그림이 되는 자리)와 [data-way="left|right|center"](글 블록)를
 * 찾아 경로를 만들고, 스크롤에 맞춰 그린다. [data-reveal] 블록은 화면에 들어올 때 나타난다.
 */
export function StoryShell({
  icon,
  children,
}: {
  icon?: IconKey;
  children: ReactNode;
}) {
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
    const next: Seg[] = [];
    let cur = { x: cx, y: 0 };
    let from = 0;
    let d = `M ${cur.x} ${cur.y}`;
    if (slotEl && icon) {
      const slot = box(slotEl);
      const shape = ICONS[icon];
      const k = slot.w / 160;
      const entry = {
        x: slot.x + shape.start[0] * k,
        y: slot.y + shape.start[1] * k,
      };
      next.push({
        d: `${d}${curve(cur.x, cur.y, entry.x, entry.y)}`,
        tx: 0,
        ty: 0,
        k: 1,
        a: 0,
        b: entry.y,
      });
      next.push({
        d: shape.d,
        tx: slot.x,
        ty: slot.y,
        k,
        a: entry.y,
        b: entry.y + ICON_SPAN * k,
      });
      cur = { x: slot.x + shape.end[0] * k, y: slot.y + shape.end[1] * k };
      from = entry.y + ICON_SPAN * k;
      d = `M ${cur.x} ${cur.y}`;
      if (mobile) {
        // 좁은 화면: 아이콘을 그린 뒤 글을 가로지르지 않도록 곧바로 왼쪽 여백으로 돌아간다.
        const back = { x: cx, y: slot.y + slot.h + 36 };
        d += curve(cur.x, cur.y, back.x, back.y);
        cur = back;
      }
    }
    story.querySelectorAll<HTMLElement>("[data-way],[data-shape]").forEach((el) => {
      const b = box(el);
      const wide = el.dataset.shape ? WIDE_SHAPES[el.dataset.shape] : undefined;
      if (wide) {
        // 선이 이 자리에서 그림이 된다: 지금까지의 선을 끊고, 모양을 그린 뒤, 모양의 끝에서 다시 이어 간다.
        const k = b.w / wide.w;
        const entry = { x: b.x + wide.start[0] * k, y: b.y + wide.start[1] * k };
        if (entry.y <= Math.max(cur.y, from) + 40) return;
        next.push({ d: `${d}${curve(cur.x, cur.y, entry.x, entry.y)}`, tx: 0, ty: 0, k: 1, a: from, b: entry.y });
        from = b.y + wide.h * k;
        next.push({ d: wide.d, tx: b.x, ty: b.y, k, a: entry.y, b: from });
        cur = { x: b.x + wide.end[0] * k, y: b.y + wide.end[1] * k };
        d = `M ${cur.x} ${cur.y}`;
        return;
      }
      // 글이 왼쪽이면 선은 오른쪽으로, 가운데 블록이면 정중앙으로 지난다.
      const bow =
        mobile || el.dataset.way === "center"
          ? 0
          : (el.dataset.way === "left" ? 1 : -1) * r.width * 0.04;
      const way = { x: cx + bow, y: b.y + b.h * 0.5 };
      if (way.y <= cur.y + 40) return;
      d += curve(cur.x, cur.y, way.x, way.y);
      cur = way;
    });
    const end = { x: cx, y: r.height - 8 };
    d += curve(cur.x, cur.y, end.x, end.y);
    next.push({ d, tx: 0, ty: 0, k: 1, a: from, b: end.y });
    setSegs(next);
  }, [icon]);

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
    lengths.current = pathRefs.current.map((el) =>
      el ? el.getTotalLength() : 0,
    );
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const t0 = performance.now();
    let raf = 0;

    const update = () => {
      raf = 0;
      const intro = Math.min(1, (performance.now() - t0) / INTRO_MS);
      const ease = 1 - Math.pow(1 - intro, 3);
      const y = reduced
        ? Infinity
        : window.innerHeight * TIP * ease - story.getBoundingClientRect().top;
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
        dot.setAttribute(
          "transform",
          `translate(${pt.x * seg.k + seg.tx} ${pt.y * seg.k + seg.ty})`,
        );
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
    storyRef.current
      ?.querySelectorAll("[data-reveal]")
      .forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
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
            transform={
              seg.tx || seg.ty
                ? `translate(${seg.tx} ${seg.ty}) scale(${seg.k})`
                : undefined
            }
            strokeWidth={1.6 / seg.k}
          />
        ))}
        <g ref={dotRef} className={s.tip}>
          <circle r="9" className={s.halo} />
          <circle r="4" />
        </g>
      </svg>
      {children}
    </div>
  );
}
