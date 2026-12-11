"use client";

import type { KnowledgeNote } from "@/types/portfolio";

type KnowledgeCardProps = {
  note: KnowledgeNote;
  onOpen: (slug: string) => void;
};

/** 지식 목록의 한 줄: 분류 · 제목 · 날짜. 키워드와 본문은 열었을 때만 보인다. */
export function KnowledgeCard({ note, onOpen }: KnowledgeCardProps) {
  // 날짜만 적힌 제목(AI News — 2026.12.10)은 그날의 요약 한 줄로 바꿔 보여 준다.
  const dated = /^AI (News|Tips) — (\d{4}\.\d{2}\.\d{2})/.exec(note.title);
  const headline = dated && note.summary ? note.summary : note.title;
  const date = dated ? dated[2] : note.lastUpdated;

  return (
    <button
      type="button"
      onClick={() => onOpen(note.slug)}
      aria-label={`${note.title} 노트 열기`}
      className="group flex w-full flex-col gap-1.5 border-b border-[var(--p-rule)] py-5 text-left md:grid md:grid-cols-[150px_1fr_auto] md:items-baseline md:gap-6 md:py-6"
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--p-soft)]">
        {note.category}
      </span>
      <span className="line-clamp-2 text-[1.2rem] font-semibold leading-snug tracking-[-0.03em] transition-colors group-hover:text-[var(--p-accent)] md:line-clamp-1 md:text-[1.55rem]">
        {headline}
      </span>
      <span className="font-mono text-[11px] tracking-[0.06em] text-[var(--p-soft)]">
        {date}{" "}
        <span className="transition-colors group-hover:text-[var(--p-accent)]">
          →
        </span>
      </span>
    </button>
  );
}
