import s from "./story.module.css";

/** 본문: 선이 보고서 한 쪽을 그리고, 그 글줄이 흘러나와 세로 영상이 된다. 모양은 StoryShell 이 그린다. */
export function ReportToVideo() {
  return (
    <div className={s.thread}>
      <div className={s.threadShape} data-shape="reportToVideo" role="img" aria-label="사고보고서 한 쪽이 1분 세로 영상으로 이어지는 선 그림" />
      <p className={s.threadLabels} data-reveal>
        <span className={s.mono}>사고보고서 1쪽</span>
        <span className={s.mono}>1분 세로 영상</span>
      </p>
    </div>
  );
}

/** 합격본(2026-12-15 밤, 절연구간 판타 오취급)의 실제 제작 기록. 수치는 korail-portfolio 수치 근거표 2번 표. */
const PARTS = [
  { name: "사고", cuts: 5, line: "기관사가 신호장애로 절연구간에 비상정차한 뒤, 판타를 잘못 취급했습니다." },
  { name: "정상 절차", cuts: 2, line: "비상판타를 취급한 후 견인해야 합니다." },
  { name: "원인", cuts: 6, line: "조작 후 이중 확인 절차도 작동하지 않았습니다." },
  { name: "후속조치", cuts: 3, line: "조작 후에는 이중 확인으로 실제 취급 결과를 살펴, 오류를 놓치지 마십시오." },
];
/** 서버 6편(83컷) 전체의 진행 기록(progress.jsonl)과 비용 기록(spend.json)을 합산한 값. */
const TOTALS = [
  { value: "82곳", label: "대본 단계에서 스스로 찾아 다시 쓴 곳" },
  { value: "71 / 83컷", label: "그림이 첫 검사를 통과 · 12컷은 15번 다시 그림" },
  { value: "71 / 83컷", label: "영상이 재촬영 없이 통과 · 12컷은 15번 재촬영" },
  { value: "1 / 83컷", label: "끝내 검사를 못 넘어 가장 나은 촬영본을 쓴 컷" },
];
const CUTS = Array.from({ length: 16 }, (_, i) => `c${String(i + 1).padStart(2, "0")}`);

/**
 * 완성 영상만 덩그러니 두지 않고, 보고서 한 쪽이 영상이 되기까지의 순서를 그대로 보여 준다.
 * 대본(4부 16컷) → 컷 그림 → 검사에서 다시 그린 한 컷 → 완성 영상.
 */
export function KorailProcess() {
  return (
    <figure className={s.process}>
      <div className={s.processSteps}>
        <div className={s.processStep}>
          <p className={s.mono}>01 대본 · 보고서 1쪽 → 16컷</p>
          <ol className={s.processParts}>
            {PARTS.map((p) => (
              <li key={p.name}>
                <b>
                  {p.name} <em>{p.cuts}컷</em>
                </b>
                <span>“{p.line}”</span>
              </li>
            ))}
          </ol>
        </div>

        <div className={s.processStep}>
          <p className={s.mono}>02 그림 · 컷마다 첫 장면 한 장</p>
          <ul className={s.processCuts}>
            {CUTS.map((c) => (
              <li key={c}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/korail/${c}.webp`} alt={`${c} 컷 그림`} width={270} height={484} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>

        <div className={s.processStep}>
          <p className={s.mono}>03 검사 · 틀린 그림만 다시</p>
          <div className={s.processFix}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/korail/c12-rejected.webp" alt="c12 첫 그림: 위에서 내려다본 판타" width={270} height={484} loading="lazy" data-off />
            <i aria-hidden>→</i>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/korail/c12.webp" alt="c12 다시 그린 그림: 옆에서 본 판타" width={270} height={484} loading="lazy" />
            <p>
              12번 컷. 검사 역할이 “올라간 판타를 옆모습으로 보여 줄 것”을 지적했고, 그 컷만 다시 그렸습니다. 통과한 그림이 영상의 첫 장면이 됩니다.
            </p>
          </div>
        </div>
      </div>

      <div className={s.processResult}>
        <p className={s.mono}>04 영상 · 사람 손 없이 완성</p>
        <div className={s.processPhone}>
          <video
            src="/videos/korail/pantograph-66s.mp4"
            poster="/images/korail/pantograph-66s.jpg"
            controls
            preload="none"
            playsInline
          />
        </div>
        <p className={s.processMeta}>
          <b>66초 · 16컷</b>
          $4.09 · 41.1분
        </p>
      </div>

      <div className={s.processTotals}>
        <p className={s.mono}>서버에서 완성한 6편 · 83컷 전체</p>
        {TOTALS.map((t) => (
          <div key={t.label}>
            <b>{t.value}</b>
            <span>{t.label}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}
