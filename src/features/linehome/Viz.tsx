import type { VizKey } from "./content";
import s from "./linehome.module.css";

const BARS = [
  { label: "Precision", before: 0.447, after: 0.982 },
  { label: "mAP50", before: 0.872, after: 0.988 },
  { label: "mAP50-95", before: 0.747, after: 0.925 },
];
const BRANCHES = ["텍스트 답변", "로봇 행동", "웹 검색", "기억 검색", "간호사 호출"];
const MODELS = ["SMPL", "PIFuHD", "ICON", "ECON"];
/** docs/rag/eval-results.json · v4 hybrid · 답이 있는 102문항 (hit1 0.667 · hit3 0.912 · hit5 0.971) */
const HITS = [
  { label: "1번째 근거", n: 68, rate: "66.7%" },
  { label: "상위 3개", n: 93, rate: "91.2%" },
  { label: "상위 5개", n: 99, rate: "97.1%" },
];

const RUNS = [
  { label: "선로전환기", min: 48.1, cost: 3.61 },
  { label: "운전용품", min: 29.2, cost: 2.82 },
  { label: "승강문", min: 44.5, cost: 4.98 },
  { label: "절연구간 1", min: 42.4, cost: 3.53 },
  { label: "절연구간 2", min: 41.1, cost: 4.09 },
  { label: "절연구간 3", min: 33.0, cost: 3.6 },
];

/** 레퍼런스의 지도 자리에 들어가는 작은 도표. 전부 정적 마크업 — 캔버스·차트 라이브러리 없음. */
export function Viz({ kind }: { kind: VizKey }) {
  if (kind === "runs") {
    return (
      <div className={s.viz}>
        <ul className={s.bars} aria-label="서버에서 완성한 영상 6편의 제작 시간과 비용">
          {RUNS.map((r) => (
            <li key={r.label}>
              <span className={s.barLabel}>{r.label}</span>
              <span className={s.barTrack}>
                <i className={s.barAfter} style={{ width: `${(r.min / 60) * 100}%` }} />
              </span>
              <span className={s.barValue}>
                <b>{r.min.toFixed(1)}분</b> · ${r.cost.toFixed(2)}
              </span>
            </li>
          ))}
        </ul>
        <p className={s.legend}>
          <span className={s.swatch} /> 보고서 입력부터 완성까지 (막대 끝 = 60분)
        </p>
      </div>
    );
  }
  if (kind === "hit") {
    return (
      <div className={s.viz}>
        <ul className={s.bars} aria-label="평가 질문 102개에서 정답 근거가 나온 순위">
          {HITS.map((h) => (
            <li key={h.label}>
              <span className={s.barLabel}>{h.label}</span>
              <span className={s.barTrack}>
                <i className={s.barAfter} style={{ width: `${(h.n / 102) * 100}%` }} />
              </span>
              <span className={s.barValue}>
                <b>{h.n}개</b> / 102 · {h.rate}
              </span>
            </li>
          ))}
        </ul>
        <p className={s.legend}>
          <span className={s.swatch} /> 정답 근거가 그 순위 안에 나온 질문 수
        </p>
      </div>
    );
  }
  if (kind === "tests") {
    return (
      <div className={s.viz} role="img" aria-label="테스트 272개 전부 통과">
        <div className={`${s.dots} ${s.dotsDense}`} style={{ gridTemplateColumns: "repeat(34, 1fr)" }}>
          {Array.from({ length: 272 }, (_, i) => (
            <i key={i} className={s.dot} />
          ))}
        </div>
        <p className={s.legend}>
          <span className={s.swatch} /> 통과 272 · 실패 0
        </p>
      </div>
    );
  }
  if (kind === "branch") {
    return (
      <div className={s.viz}>
        <svg className={s.branch} viewBox="0 0 360 170" role="img" aria-label="요청 하나가 다섯 가지 처리로 분기">
          <circle cx="14" cy="85" r="6" className={s.fillAccent} />
          {BRANCHES.map((label, i) => {
            const y = 17 + i * 34;
            return (
              <g key={label}>
                <path d={`M20 85 C110 85 110 ${y} 200 ${y}`} className={s.strokeAccent} opacity={1 - i * 0.14} />
                <text x="210" y={y + 5} className={s.branchText}>
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }
  if (kind === "bars") {
    return (
      <div className={s.viz}>
        <ul className={s.bars}>
          {BARS.map((b) => (
            <li key={b.label}>
              <span className={s.barLabel}>{b.label}</span>
              <span className={s.barTrack}>
                <i className={s.barBefore} style={{ width: `${b.before * 100}%` }} />
                <i className={s.barAfter} style={{ width: `${b.after * 100}%` }} />
              </span>
              <span className={s.barValue}>
                {b.before.toFixed(3)} → <b>{b.after.toFixed(3)}</b>
              </span>
            </li>
          ))}
        </ul>
        <p className={s.legend}>
          <span className={`${s.swatch} ${s.swatchOff}`} /> 재학습 전
          <span className={s.swatch} /> 재학습 후
        </p>
      </div>
    );
  }
  return (
    <div className={s.viz}>
      <ul className={s.chips}>
        {MODELS.map((m) => (
          <li key={m} className={s.chipOff}>
            {m}
          </li>
        ))}
      </ul>
      <p className={s.pivotArrow}>↓</p>
      <ul className={s.chips}>
        <li className={s.chipOn}>Stable Diffusion 생성 · 전문가 역할 프롬프트 · 옵션 비교</li>
      </ul>
    </div>
  );
}
