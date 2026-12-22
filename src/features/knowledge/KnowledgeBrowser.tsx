"use client";

import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { KnowledgeCard } from "@/features/knowledge/KnowledgeCard";
import { KnowledgeReader } from "@/features/knowledge/KnowledgeReader";
import type { KnowledgeNote } from "@/types/portfolio";

type KnowledgeBrowserProps = {
  notes: KnowledgeNote[];
  className?: string;
};

/** 처음에 보여 주는 줄 수. */
const PAGE = 8;

const FILTERS = [
  "All",
  "AI News",
  "AI Tips",
  "Voice AI",
  "Prompt Engineering",
  "RAG",
  "Computer Vision",
  "MCP",
  "Agent",
];

export function KnowledgeBrowser({
  notes,
  className = "",
}: KnowledgeBrowserProps) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE);

  useEffect(() => {
    const id = window.setTimeout(() => setDebouncedQuery(query), 300);
    return () => window.clearTimeout(id);
  }, [query]);

  const filteredNotes = useMemo(() => {
    const normalized = debouncedQuery.trim().toLowerCase();

    return notes.filter((note) => {
      const matchesFilter =
        activeFilter === "All" ||
        note.category.includes(activeFilter) ||
        note.keywords.some((keyword) =>
          keyword.toLowerCase().includes(activeFilter.toLowerCase()),
        );

      if (!normalized) return matchesFilter;

      const matchesQuery = [
        note.title,
        note.category,
        note.summary,
        ...note.keywords,
      ].some((item) => item.toLowerCase().includes(normalized));

      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, debouncedQuery, notes]);

  const openNote = openSlug
    ? (notes.find((note) => note.slug === openSlug) ?? null)
    : null;

  const handleKeywordSelect = (keyword: string) => {
    setActiveFilter("All");
    setQuery(keyword);
    setDebouncedQuery(keyword);
    setOpenSlug(null);
  };

  const visible = filteredNotes.slice(0, limit);

  return (
    <section className={`px-6 pb-20 md:px-[8vw] ${className}`}>
      <div className="flex flex-col gap-4 border-b border-[var(--p-rule)] pb-6 lg:flex-row lg:items-center lg:justify-between">
        <label className="flex w-full items-center gap-3 rounded-full bg-white/65 px-5 py-2.5 lg:max-w-[280px]">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--p-soft)]"
            aria-hidden="true"
          />
          <span className="sr-only">지식 검색</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            className="w-full bg-transparent text-[14px] outline-none placeholder:text-[var(--p-soft)]"
          />
        </label>

        <div className="-mx-1 flex flex-nowrap gap-1.5 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:justify-end lg:overflow-visible lg:pb-0">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => {
                setActiveFilter(filter);
                setLimit(PAGE);
              }}
              aria-pressed={activeFilter === filter}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                activeFilter === filter
                  ? "bg-[var(--p-accent)] text-white"
                  : "text-[var(--p-soft)] hover:text-[var(--p-accent)]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {filteredNotes.length === 0 ? (
        <p className="py-24 text-center text-[var(--p-soft)]">
          조건에 맞는 노트가 없습니다.
        </p>
      ) : (
        <>
          {visible.map((note) => (
            <KnowledgeCard key={note.slug} note={note} onOpen={setOpenSlug} />
          ))}
          {filteredNotes.length > limit ? (
            <button
              type="button"
              onClick={() => setLimit((value) => value + PAGE)}
              className="mx-auto mt-10 block border-b border-current pb-0.5 text-[14px] font-medium hover:text-[var(--p-accent)]"
            >
              더 보기 ({filteredNotes.length - limit})
            </button>
          ) : null}
        </>
      )}

      <KnowledgeReader
        note={openNote}
        onClose={() => setOpenSlug(null)}
        onKeywordSelect={handleKeywordSelect}
      />
    </section>
  );
}
