import type { ProjectCard } from "@/types/portfolio";

export const projectCards: ProjectCard[] = [
  {
    slug: "ai-docent",
    href: "/projects/ai-docent",
    name: "Digital Docent",
    oneLiner: "페이지 문맥과 근거 검색을 음성·3D 표현까지 잇는 전역 AI 도슨트",
    problem: "여러 프로젝트에 흩어진 정보를 방문자가 직접 탐색해야 하는 비용을 줄였습니다.",
    highlights: ["BM25 + Dense Hybrid RAG", "Hit@5 0.971", "Supertonic + LAM 4D lip-sync"],
    status: "Production",
    scope: "solo",
  },
  {
    slug: "bcos",
    href: "/projects/bcos",
    name: "BCOS",
    oneLiner: "작업 계약과 독립 검토로 AI 개발 세션을 운영하는 Project OS",
    problem: "세션이 바뀌어도 결정·검증·기억이 프로젝트에 남는 구조가 필요했습니다.",
    highlights: ["Claude manager · Codex worker", "AC 50/50 · 272/272 tests"],
    status: "v1 Done",
    scope: "solo",
  },
  {
    slug: "armi",
    href: "/projects/armi",
    name: "ARMI",
    oneLiner: "병상 요청을 답변·검색·기억·로봇 행동·간호사 호출로 분기하는 Healthcare AI",
    problem: "환자의 자연어 요청을 여러 기기와 실제 행동까지 끊김 없이 연결해야 했습니다.",
    highlights: ["LangGraph Tool Calling", "Redis 대화 + Chroma 장기 기억", "Robot Action · gRPC / STOMP"],
    status: "SSAFY Team",
    scope: "team",
  },
  {
    slug: "crime-scene",
    href: "/projects/crime-scene",
    name: "Crime Scene",
    oneLiner: "3D 탐색과 자유형 AI 심문을 증거 기반 추리로 묶은 웹 게임",
    problem: "LLM의 임의 답변이 게임 진행 조건과 정답 구조를 바꾸지 않도록 경계가 필요했습니다.",
    highlights: ["LLM ≠ progression gate", "concededTopicIds whitelist", "V1 · V2 planned"],
    status: "V1 Current",
    scope: "solo",
  },
  {
    slug: "hangarae",
    href: "/projects/hangarae",
    name: "행가래",
    oneLiner: "깊이 좌표와 포즈 인식을 실시간 3D 운동 피드백으로 바꾼 재활 보조 시스템",
    problem: "온디바이스 환경에서 발 포인트 정확도와 실시간 피드백 속도를 함께 확보해야 했습니다.",
    highlights: ["YOLO Pose + Depth", "mAP50 0.872 → 0.988 (model eval)", "Jetson Orin Nano"],
    status: "SSAFY 1위",
    scope: "team",
  },
  {
    slug: "claw-dev",
    href: "/projects/claw-dev",
    name: "Claw Dev",
    oneLiner: "역할별 토론과 실제 검증·수리 루프를 실험한 멀티에이전트 워크스페이스",
    problem: "고정 순서의 에이전트 대화를 근거 있는 협업과 실행 가능한 코드로 전환해야 했습니다.",
    highlights: ["6 roles · support / refine / challenge", "repair loop ≤ 3", "Gemini → Ollama fallback"],
    status: "Lab",
    scope: "solo",
  },
  {
    slug: "wedding",
    href: "/projects/wedding",
    name: "Wedding Dress AI",
    oneLiner: "3D 복원 실패를 분석해 생성형 비교 경험으로 전환한 가상 피팅 연구",
    problem: "인체 복원 모델로는 부피가 큰 웨딩드레스 형상을 안정적으로 재현하기 어려웠습니다.",
    highlights: ["SMPL · PIFuHD · ICON · ECON 비교", "Stable Diffusion pivot"],
    status: "최우수상",
    scope: "team",
  },
];

// 전시 분류는 원본 데이터와 분리한다. 숨긴 프로젝트의 데이터/라우트는 유지한다.
export const personalProjectSlugs = ["ai-docent", "bcos", "crime-scene"] as const;

export const personalProjectCards: ProjectCard[] = personalProjectSlugs.map((slug) => {
  const project = projectCards.find((item) => item.slug === slug);
  if (!project) throw new Error(`Missing personal project card: ${slug}`);
  return project;
});
