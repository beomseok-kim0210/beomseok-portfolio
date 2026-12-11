import { redirect } from "next/navigation";

// 이미 배포·공유된 /docent 링크를 살리기 위해 삭제 대신 리다이렉트한다.
// 3차 리메이크부터 도슨트는 자기 프로젝트 페이지에서 만난다.
export default function DocentPage() {
  redirect("/projects/ai-docent");
}
