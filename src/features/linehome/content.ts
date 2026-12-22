/** Home (3차 리메이크) 콘텐츠. 수치는 src/data/projects.ts · about.ts · projectCards.ts 에 있는 값만 쓴다. */

export type IconKey = "docent" | "agents" | "armi" | "hangarae" | "wedding" | "crime" | "korail";

/**
 * 한 붓으로 그리는 160×160 아이콘. 선이 위에서 들어와 이 모양이 된 뒤 아래로 흘러 나간다.
 * 한 번 그린 획 위를 되짚는 구간(보이지 않음)으로 시작점은 위쪽, 끝점은 아래쪽에 두었다.
 */
export const ICONS: Record<IconKey, { d: string; start: [number, number]; end: [number, number] }> = {
  // 열차 앞모습과 선로 — 철도 안전교육 영상
  korail: {
    d: "M80 20 H96 Q116 20 116 44 V100 Q116 112 104 112 H56 Q44 112 44 100 V44 Q44 20 64 20 H80 H96 Q116 20 116 44 V76 H44 V100 Q44 112 56 112 L40 140 L56 112 H64 A7 7 0 1 1 64 98 A7 7 0 1 1 64 112 H96 A7 7 0 1 1 96 98 A7 7 0 1 1 96 112 H104 L120 140 H40",
    start: [80, 20],
    end: [40, 140],
  },
  // 말풍선 + 음성 파형 — 근거를 찾아 말로 답하는 도슨트
  docent: {
    d: "M24 64 V44 Q24 24 44 24 H116 Q136 24 136 44 V84 Q136 104 116 104 H78 L52 130 V104 H44 Q24 104 24 84 V64 H50 L59 46 L71 82 L83 38 L95 80 L105 54 L111 64 H136",
    start: [24, 64],
    end: [136, 64],
  },
  // 서로 이어진 세 노드 — 역할을 나눈 에이전트와 검토 루프 (Claw Dev → BCOS)
  agents: {
    d: "M80 20 A16 16 0 1 1 80 52 A16 16 0 1 1 80 20 A16 16 0 1 1 80 52 L40 96 A16 16 0 1 1 40 128 A16 16 0 1 1 40 96 L120 96 A16 16 0 1 1 120 128 A16 16 0 1 1 120 96 L80 52 L120 96 A16 16 0 1 1 120 128",
    start: [80, 20],
    end: [120, 128],
  },
  // 안테나·귀·바이저가 있는 로봇 머리 — 병상 보조 로봇
  armi: {
    d: "M80 6 A6 6 0 1 1 80 18 A6 6 0 1 1 80 6 A6 6 0 1 1 80 18 V34 H48 Q32 34 32 50 V58 H24 V68 H44 Q44 58 54 58 H106 Q116 58 116 68 Q116 78 106 78 H54 Q44 78 44 68 H24 V78 H32 V58 V100 Q32 116 48 116 H112 Q128 116 128 100 V78 H136 V58 H128 V50 Q128 34 112 34 H80 H112 Q128 34 128 50 V100 Q128 116 112 116",
    start: [80, 6],
    end: [112, 116],
  },
  // 운동화 옆모습 — 발 포인트 인식
  hangarae: {
    d: "M34 50 L32 110 Q32 126 48 126 H124 Q142 126 138 108 Q134 94 110 90 L84 60 Q73 67 62 60 L58 48 Q46 55 34 50 L32 108 H138",
    start: [34, 50],
    end: [138, 108],
  },
  // 드레스 — 하트넥, 허리, 물결 밑단
  wedding: {
    d: "M62 16 V42 Q71 33 80 46 Q89 33 98 42 V16 V42 Q100 60 92 72 Q118 104 132 140 Q119 149 106 140 Q93 149 80 140 Q67 149 54 140 Q41 149 28 140 Q42 104 68 72 Q60 60 62 42 Q60 60 68 72 Q42 104 28 140",
    start: [62, 16],
    end: [28, 140],
  },
  // 돋보기 — 증거 기반 추리
  crime: {
    d: "M68 24 A40 40 0 1 1 68 104 A40 40 0 1 1 68 24 A40 40 0 0 1 96.3 92.3 L136 132",
    start: [68, 24],
    end: [136, 132],
  },
};

/**
 * 본문 중간에서 선이 잠시 그림이 되는 넓은 모양. 선이 위 가운데로 들어와 아래 가운데로 나간다.
 * 지나간 획을 되짚는 구간은 겹쳐서 보이지 않는다.
 */
export const WIDE_SHAPES: Record<string, { w: number; h: number; d: string; start: [number, number]; end: [number, number] }> = {
  // 보고서 한 쪽의 글줄이 종이 밖으로 흘러나와 세로 화면의 재생 버튼이 된다
  reportToVideo: {
    w: 520,
    h: 220,
    d: "M260 0 C260 24 115 10 115 40 H60 V180 H170 V40 H115 H60 V84 H146 A14 14 0 0 1 146 112 H84 A14 14 0 0 0 84 140 H190 C260 140 280 110 350 110 V42 Q350 30 362 30 H418 Q430 30 430 42 V178 Q430 190 418 190 H362 Q350 190 350 178 V110 H376 V90 L408 110 L376 130 V110 H350 V178 Q350 190 362 190 H390 C390 215 260 195 260 220",
    start: [260, 0],
    end: [260, 220],
  },
};

export type VizKey = "runs" | "hit" | "tests" | "branch" | "bars" | "pivot";

export interface Chapter {
  id: string;
  /** 챕터 끝 버튼에 쓰는 짧은 이름 */
  name: string;
  icon: IconKey;
  viz: VizKey;
  /** 수치 문장: [앞, 강조, 뒤] */
  metric: [string, string, string];
  source: string;
  statement: string;
  byline: string;
  href: string;
}

export const chapters: Chapter[] = [
  {
    id: "korail",
    name: "KORAIL",
    icon: "korail",
    viz: "runs",
    metric: ["사고보고서 한 쪽이 ", "39.7분", " 뒤 1분 영상이 됩니다."],
    source: "KORAIL 안전교육 영상 에이전트 · 서버에서 사람 손 없이 6편 · 한 편 평균 $3.77",
    statement: "긴 보고서를 읽을 틈이 없는 현장에, 휴대폰으로 보는 1분을.",
    byline: "한국철도공사 미래내일 일경험 · 4인 팀 · 팀장 · 최우수상",
    href: "/projects/korail",
  },
  {
    id: "ai-docent",
    name: "Digital Docent",
    icon: "docent",
    viz: "hit",
    metric: ["질문 102개 중 ", "99개", "는 상위 5개 근거 안에서 답을 찾습니다."],
    source: "Digital Docent · Hybrid RAG (BM25 + Dense) · Hit@5 0.971 · 직접 만든 평가 질문 102개 기준",
    statement: "흩어진 프로젝트 정보를, 방문자가 직접 찾지 않아도 되게.",
    byline: "Digital Docent · 개인 프로젝트 · Production",
    href: "/projects/ai-docent",
  },
  {
    id: "armi",
    name: "ARMI",
    icon: "armi",
    viz: "branch",
    metric: ["환자의 한마디는 ", "5갈래", "로 나뉩니다."],
    source: "ARMI · Qwen 30B LangGraph 구조화 출력 분기",
    statement: "병실에서 AI는 어디까지 사람을 도울 수 있을까?",
    byline: "ARMI · SSAFY 팀 프로젝트",
    href: "/projects/armi",
  },
  {
    id: "hangarae",
    name: "행가래",
    icon: "hangarae",
    viz: "bars",
    metric: ["발 포인트 Precision을 ", "0.447 → 0.982", "로 끌어올렸습니다."],
    source: "행가래 · YOLOv11-M 재학습 전후 (모델 평가 지표) · 20,507장 선별·검수",
    statement: "운동은 했지만, 정말 올바르게 움직인 걸까?",
    byline: "행가래 · SSAFY 프로젝트 대회 1위",
    href: "/projects/hangarae",
  },
  {
    id: "wedding",
    name: "Wedding Dress AI",
    icon: "wedding",
    viz: "pivot",
    metric: ["3D 복원 모델 ", "4개", "를 비교하고, 방향을 바꿨습니다."],
    source: "Wedding Dress AI · 3D 복원 → 생성형 비교 경험으로 전환",
    statement: "사람은 자신에게 어울리는 선택을 얼마나 알고 있을까?",
    byline: "Wedding Dress AI · 팀 프로젝트 · 최우수상",
    href: "/projects/wedding",
  },
];

export interface RailCard {
  slug: string;
  href: string;
  name: string;
  status: string;
  oneLiner: string;
  icon: IconKey;
}

/** 하단 레일. BCOS·Claw Dev 는 홈에서 내렸다(상세 페이지 /projects/bcos · /projects/claw-dev 는 유지). */
export const railCards: RailCard[] = [
  { slug: "korail", href: "/projects/korail", name: "KORAIL 안전교육 영상", status: "일경험 · 최우수상", icon: "korail", oneLiner: "사고보고서 한 쪽을 1분 세로 안전교육 영상으로 바꾸는 AI 에이전트 서비스" },
  { slug: "ai-docent", href: "/projects/ai-docent", name: "Digital Docent", status: "Production", icon: "docent", oneLiner: "페이지 문맥과 근거 검색을 음성·3D 표현까지 잇는 전역 AI 도슨트" },
  { slug: "armi", href: "/projects/armi", name: "ARMI", status: "SSAFY Team", icon: "armi", oneLiner: "병상 요청을 답변·검색·기억·로봇 행동·간호사 호출로 분기하는 Healthcare AI" },
  { slug: "crime-scene", href: "/projects/crime-scene", name: "Crime Scene", status: "V1 Current", icon: "crime", oneLiner: "3D 탐색과 자유형 AI 심문을 증거 기반 추리로 묶은 웹 게임" },
  { slug: "hangarae", href: "/projects/hangarae", name: "행가래", status: "SSAFY 1위", icon: "hangarae", oneLiner: "깊이 좌표와 포즈 인식을 실시간 3D 운동 피드백으로 바꾼 재활 보조 시스템" },
  { slug: "wedding", href: "/projects/wedding", name: "Wedding Dress AI", status: "최우수상", icon: "wedding", oneLiner: "3D 복원 실패를 분석해 생성형 비교 경험으로 전환한 가상 피팅 연구" },
];

export const contact = {
  email: "yongt102028@gmail.com",
  github: "https://github.com/beomseok-kim0210",
};
