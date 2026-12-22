import Link from "next/link";

import s from "./paper-header.module.css";

const LINKS = [
  { label: "Projects", href: "/#projects" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "Playground", href: "/playground" },
  { label: "About", href: "/about" },
];

/** 새 홈(선 한 줄)과 같은 알약형 헤더. 상세·소개·지식·플레이그라운드 페이지가 함께 쓴다. */
export function PaperHeader() {
  return (
    <header className={s.top}>
      <Link href="/" className={s.pill}>
        <span className={s.mark} aria-hidden />
        김범석 · AI Product Engineer
      </Link>
      <nav className={s.pill} aria-label="Primary">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} prefetch={false}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
