import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailLayout } from "@/components/project/ProjectDetailLayout";
import { getProjectDetail } from "@/data/projectDetails";

export const metadata: Metadata = {
  title: "KORAIL 안전교육 영상 에이전트 Case Study",
  description: "사고보고서 한 쪽을 1분 세로 안전교육 영상으로 바꾸는 AI 에이전트를 만들고, 서버에서 6편을 사람 손 없이 완성했습니다.",
};

export default function KorailProjectPage() {
  const project = getProjectDetail("korail");
  if (!project) notFound();
  return <ProjectDetailLayout project={project} />;
}
