import type { Metadata } from "next";
import { PaperHeader } from "@/components/ui/PaperHeader";
import { studyNoteCount } from "@/data/studyNotes";
import { DesignPromptLibrary } from "@/features/knowledge/DesignPromptLibrary";
import { KnowledgeBrowser } from "@/features/knowledge/KnowledgeBrowser";
import { StudyNotes } from "@/features/knowledge/StudyNotes";
import s from "@/features/linehome/story.module.css";
import { getKnowledgeNotes } from "@/lib/knowledge";

export const metadata: Metadata = {
  title: "AI Knowledge",
  description:
    "Prompt Engineering, Voice AI, RAG, Multi-Agent, Computer Vision, MCP를 다루는 개인 AI 지식 베이스.",
};

/** Knowledge (3차 리메이크): 제목 한 줄씩만 보이는 목록. 프롬프트 라이브러리와 학습 노트는 접어 둔다. */
export default function KnowledgePage() {
  const notes = getKnowledgeNotes();
  const lastUpdated = notes
    .map((note) => note.lastUpdated)
    .sort((a, b) => b.localeCompare(a))[0];

  return (
    <main className="paper">
      <PaperHeader />
      <div className={s.root}>
        <header className={s.pageHead}>
          <p className={s.mono}>
            AI Knowledge · {notes.length} notes · {lastUpdated ?? "—"}
          </p>
          <h1>
            <span>빠르게 변하는 AI를</span>
            <span>쓸 수 있는 지식으로.</span>
          </h1>
        </header>

        <KnowledgeBrowser notes={notes} />

        <section className={s.after}>
          <details className={s.full}>
            <summary>디자인 프롬프트 라이브러리 펼치기</summary>
            <div className={s.fullBody}>
              <DesignPromptLibrary />
            </div>
          </details>
          <details className={s.full}>
            <summary>학습 노트 {studyNoteCount}개 펼치기</summary>
            <div className={s.fullBody}>
              <StudyNotes />
            </div>
          </details>
        </section>
      </div>
    </main>
  );
}
