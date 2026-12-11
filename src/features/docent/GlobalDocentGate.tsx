"use client";

import { usePathname } from "next/navigation";

import { isDocentRoute } from "./docentRoutes";
import { GlobalDocent } from "./GlobalDocent";

/** 도슨트는 자기 프로젝트 페이지와 보관 전시(/archive)에서만 뜬다. 나머지 페이지에는 올리지 않는다. */
export function GlobalDocentGate() {
  return isDocentRoute(usePathname()) ? <GlobalDocent /> : null;
}
