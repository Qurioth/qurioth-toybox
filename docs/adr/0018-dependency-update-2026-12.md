# 0018. 2026年12月の依存更新で、上げなかったメジャー版と Corepack の入れ方を決める

## ステータス

Accepted

## 日付

2026-12-12

## コンテキスト

Renovate をやめて依存は手で更新している([ADR-0003](0003-drop-renovate.md))。今回 Node.js・Next.js と
`package.json` の依存をまとめて最新に上げようとしたところ、そのまま上げると困るものがいくつかあった。

- **Node.js 26(現行 LTS)は Corepack を同梱しない。** Node.js 25 から Corepack が配布物から外れた。
  pnpm は Corepack + `packageManager` で固定する方針([ADR-0004](0004-migrate-yarn-to-pnpm.md)、
  [ADR-0010](0010-adopt-mise-for-node-version.md))なので、Corepack を別に入れる必要がある。
  CI の `corepack enable` は、これまでランナーにもともと入っている Node.js 付属の Corepack に
  頼っていた。
- **pnpm 12 はロックファイルの先頭に `packageManagerDependencies` の文書を足す。** 書式のバージョン
  (`lockfileVersion: '9.0'`)は同じだが、YAML が複数の文書になる。Vercel は `packageManager` を見ずに
  古い pnpm(9 系)でインストールすることがあり(#26)、その pnpm がこの形を読めるか確かめていない。
  pnpm 11.29.1 では足されない。
- **TypeScript 7 は Next.js の既定の型チェックで使えない。** TypeScript 7 には Next.js が `next build` で
  使う JavaScript のコンパイラ API が無い。`experimental.useTypeScriptCli` で `tsc` に切り替えれば動くが、
  Next.js 自身が実験的で本番向けではないとしている。
- **Tailwind CSS 4 系に合わせた版が出ている。** `tailwind-merge` 3 系と `flowbite` 3 系以降は
  Tailwind CSS 4 系が前提で、3 系では使えない。Tailwind CSS 4 系への移行は設定ファイルの書き方から
  変わる大きな作業になる。
- **Biome 2.6 は Markdown も整形するようになった。** シナリオ本文などの Markdown は行末の半角スペース
  2つで改行していて([ADR-0014](0014-establish-scenario-markdown-conventions.md))、整形で描画が
  変わるおそれがある。

## 決定

- Node.js は 26(LTS)に上げる。Corepack は npm から入れる(`npm install -g corepack@latest` のあとに
  `corepack enable`)。CI の「Enable Corepack」もそうする。開発機の手順は README に書く。
- pnpm は 11 系の最新(11.29.1)にとどめ、12 系には上げない。上げるのは、Vercel のビルドで
  pnpm 12 のロックファイルが読めることを確かめてからにする。
- TypeScript は 6 系(既定の型チェックで動く最新)にとどめる。TypeScript 6 は `types` の既定値が
  空になったので、`tsconfig.json` に `"types": ["node", "mdx"]` を明示する(`*.mdx` の型が
  見つからなくなるため)。
- Tailwind CSS は 3 系にとどめる。合わせて `tailwind-merge` は 2 系、`flowbite` は 2 系(2.5.2)に
  とどめる。`flowbite` 2.5.1 → 2.5.2 では生成 CSS が変わらないことを確かめた。
  `tailwindcss-animated` は 2 系が Tailwind CSS 3 系にも対応しているので上げる。
- Biome の Markdown の整形は `biome.json` で無効にし、これまでどおり Markdown は手で整える。
- Next.js 16.5 の `next dev` がリポジトリ直下に `AGENTS.md`(AI エージェント向けの案内と
  アップグレードの通知)を書き出す機能は、`next.config.mjs` の `agentRules: false` と
  `experimental.agentUpgrade: false` で止める。エージェント向けの案内は CLAUDE.md にまとめており、
  依存は手で更新する方針([ADR-0003](0003-drop-renovate.md))なので、アップグレードの通知は使わない。

## 影響・トレードオフ

- 良い点: Node.js・Next.js と大半の依存が最新になり、残したものには理由が残る。
- コスト: Node.js を上げるたびに Corepack を入れ直す手間が増える。pnpm・TypeScript・
  Tailwind CSS(と、それに合わせた `tailwind-merge`・`flowbite`)は最新から一つ前のメジャー版に
  とどまるので、いずれ別に移行する。
- `tailwindcss-animated` 2 系はアニメーションの変数名が `--tw-animate-*` から
  `--default-animation-*` に変わったが、このプロジェクトは変数も修飾クラス
  (`animate-duration-*` など)も使っておらず、既定値も同じなので見た目は変わらない。
