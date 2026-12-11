import { PaperHeader } from "@/components/ui/PaperHeader";
import { projectDetails } from "@/data/projectDetails";
import { OpenGlobalDocentButton } from "@/features/docent/OpenGlobalDocentButton";
import type { IconKey } from "@/features/linehome/content";
import { pitches } from "@/features/linehome/pitch";
import { ProjectStory } from "@/features/linehome/ProjectStory";
import { CrimeSceneLaunchButton } from "@/features/playground/CrimeSceneLaunchButton";
import type { ProjectDetail } from "@/types/portfolio";
import { ProjectArchitecture } from "./ProjectArchitecture";
import { ArmiCaseStudy } from "./ArmiCaseStudy";
import { ClawDevCaseStudy } from "./ClawDevCaseStudy";
import { HangaraeCaseStudy } from "./HangaraeCaseStudy";
import { ProjectOverview } from "./ProjectOverview";
import { PersonalProjectStory } from "./PersonalProjectStory";
import { ProjectResult } from "./ProjectResult";
import { ProjectRole } from "./ProjectRole";
import { ProjectTroubleshooting } from "./ProjectTroubleshooting";
import { WeddingCaseStudy } from "./WeddingCaseStudy";

type ProjectDetailLayoutProps = {
  project: ProjectDetail;
};

const ICON: Record<string, IconKey> = {
  "ai-docent": "docent",
  bcos: "agents",
  "claw-dev": "agents",
  armi: "armi",
  "crime-scene": "crime",
  hangarae: "hangarae",
  wedding: "wedding",
};

/** 홈 레일과 같은 순서. Claw Dev 는 후속작인 BCOS 로 이어진다. */
const ORDER = ["ai-docent", "bcos", "armi", "crime-scene", "hangarae", "wedding"];

/**
 * 상세 페이지 (3차 리메이크): 위쪽은 한 프로젝트 = 한 메시지(주장 → 문제 → 한 수 → 증거 → 내 몫),
 * 기존의 긴 본문은 맨 아래 "자세한 기록"에 접어 둔다.
 */
export function ProjectDetailLayout({ project }: ProjectDetailLayoutProps) {
  const at = ORDER.indexOf(project.slug);
  const nextSlug = project.slug === "claw-dev" ? "bcos" : ORDER[(at + 1) % ORDER.length];
  const nextProject = projectDetails.find((item) => item.slug === nextSlug) ?? projectDetails[0];
  const brief = project.brief;
  const pitch = pitches[project.slug] ?? {
    claim: project.problemQuestion,
    problem: brief?.problem ?? project.description,
    move: brief?.decisions[0]?.title ?? "",
    proof: {
      value: brief?.validation[0]?.value ?? "",
      label: brief?.validation[0]?.label ?? "",
    },
    mine: brief?.role.personal[0] ?? project.role[0] ?? "",
  };

  const full =
    project.slug === "claw-dev" ? (
      <div className="rounded-[32px] bg-[#0B1120] px-5 text-white md:px-10">
        <ClawDevCaseStudy />
      </div>
    ) : project.slug === "wedding" ? (
      <WeddingCaseStudy project={project} />
    ) : project.slug === "hangarae" ? (
      <HangaraeCaseStudy />
    ) : project.slug === "armi" ? (
      <ArmiCaseStudy />
    ) : project.personalStory ? (
      <PersonalProjectStory project={project} />
    ) : (
      <>
        <ProjectOverview project={project} />
        <ProjectRole project={project} />
        <ProjectArchitecture project={project} />
        <ProjectTroubleshooting project={project} />
        <ProjectResult project={project} />
      </>
    );

  return (
    <main className="paper">
      <PaperHeader />
      <ProjectStory
        icon={ICON[project.slug] ?? "docent"}
        label={project.label}
        title={project.title}
        status={brief?.status}
        claim={pitch.claim}
        problem={pitch.problem}
        move={pitch.move}
        proof={pitch.proof}
        mine={pitch.mine}
        decisions={brief?.decisions ?? []}
        validation={brief?.validation ?? []}
        role={brief?.role.personal ?? project.role}
        tech={project.techStack}
        videoSrc={project.media.videoSrc}
        links={project.personalStory?.links}
        next={{ href: `/projects/${nextProject.slug}`, title: nextProject.title }}
        action={
          project.slug === "ai-docent" ? (
            <OpenGlobalDocentButton label="도슨트 체험하기" />
          ) : project.slug === "crime-scene" ? (
            <CrimeSceneLaunchButton />
          ) : undefined
        }
      >
        {full}
      </ProjectStory>
    </main>
  );
}
