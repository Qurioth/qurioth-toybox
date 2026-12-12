import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // next dev がリポジトリ直下に AGENTS.md(AI エージェント向けの案内)を書き出すのを止める。
  // エージェント向けの案内は CLAUDE.md にまとめている(ADR-0018)
  agentRules: false,
  experimental: {
    // 依存は手で更新する方針(ADR-0003)なので、アップグレードの案内も書き出させない
    agentUpgrade: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "object-storage.tyo2.conoha.io",
      },
    ],
  },
};

// シナリオの専用ページ(src/scenarios/<slug>/content.mdx)を import できるようにする。
// Turbopack ではプラグインを文字列で渡す必要がある(ADR-0016)
const withMDX = createMDX({
  options: {
    remarkPlugins: [["remark-gfm", {}]],
  },
});

export default withMDX(nextConfig);
