import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Separate build dir for side-by-side production checks (dev keeps .next). Default unchanged.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // 도슨트 챗 라우트가 knowledge/*.md를 fs로 읽으므로 서버리스 번들에 포함시킨다
  outputFileTracingIncludes: {
    // 사전 계산한 문서 임베딩(npm run docent:embed)과 큐레이션 코퍼스 스냅샷(npm run docent:corpus)도 같은 라우트가 fs로 읽는다
    "/api/docent/chat": ["./knowledge/**/*", "./src/generated/docent-embeddings.json", "./src/generated/docent-corpus.json"],
  },
  // Next 15.5 devtools "Segment Explorer"가 RSC client manifest에서
  // SegmentViewNode를 못 찾아 dev 서버가 깨지는 버그가 있어 기능 자체를 끔
  experimental: {
    devtoolSegmentExplorer: false,
  },
  // 3D 모델·이미지·영상은 바뀔 때 파일명(버전 폴더)이 바뀐다. 재방문은 하루 동안 재검증 없이 캐시를 쓰고,
  // 그 뒤 일주일은 캐시를 먼저 보여주며 뒤에서 갱신한다. (기본값은 매 방문마다 304 재검증)
  async headers() {
    const media = "public, max-age=86400, stale-while-revalidate=604800";
    return [
      { source: "/models/:path*", headers: [{ key: "Cache-Control", value: media }] },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: media }] },
      { source: "/videos/:path*", headers: [{ key: "Cache-Control", value: media }] },
    ];
  },
  webpack(config, { dev }) {
    if (dev) {
      const stubPath = path.join(
        process.cwd(),
        "src/lib/next-devtools-segment-explorer-stub.tsx",
      );

      config.resolve.alias = {
        ...(config.resolve.alias ?? {}),
        "next/dist/next-devtools/userspace/app/segment-explorer-node": stubPath,
        "next/dist/esm/next-devtools/userspace/app/segment-explorer-node":
          stubPath,
      };
    }

    return config;
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

export default withMDX(nextConfig);
