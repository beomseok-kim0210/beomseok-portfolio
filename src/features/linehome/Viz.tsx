import type { VizKey } from "./content";
import s from "./linehome.module.css";

const BARS = [
  { label: "Precision", before: 0.447, after: 0.982 },
  { label: "mAP50", before: 0.872, after: 0.988 },
  { label: "mAP50-95", before: 0.747, after: 0.925 },
];
const BRANCHES = ["텍스트 답변", "로봇 행동", "웹 검색", "기억 검색", "간호사 호출"];
const MODELS = ["SMPL", "PIFuHD", "ICON", "ECON", "PaMIR"];

/** 레퍼런스의 지도 자리에 들어가는 작은 도표. 전부 정적 마크업 — 캔버스·차트 라이브러리 없음. */
export function Viz({ kind }: { kind: VizKey }) {
  if (kind === "hit") {
    return (
      <div className={s.viz} role="img" aria-label="50개 중 49개: Hit@5 0.980">
        <div className={s.dots} style={{ gridTemplateColumns: "repeat(10, 1fr)" }}>
          {Array.from({ length: 50 }, (_, i) => (
            <i key={i} className={i === 49 ? s.dotOff : s.dot} />
          ))}
        </div>
        <p className={s.legend}>
          <span className={s.swatch} /> 상위 5개 안에 근거 있음
          <span className={`${s.swatch} ${s.swatchOff}`} /> 없음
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
