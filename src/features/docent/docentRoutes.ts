/** 3D 도슨트 패널이 뜨는 주소. 그 밖의 페이지는 패널 없이 가볍게 읽힌다 (3차 리메이크). */
export const DOCENT_ROUTES = ["/projects/ai-docent", "/archive"] as const;

export const isDocentRoute = (pathname: string) => (DOCENT_ROUTES as readonly string[]).includes(pathname);
