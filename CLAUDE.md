# CLAUDE.md

このファイルは Claude Code (claude.ai/code) がこのリポジトリで作業する際のガイドです。

## プロジェクト概要

`qurioth-toybox` は個人開発の Next.js 製 Web アプリです。TRPG(テーブルトークRPG)セッションの
準備・記録に使う小道具ツール群と、写真やその他コンテンツの置き場を兼ねています。開発者は一人で、
自分のペースで機能を継ぎ足しながら育てています。

## 開発コマンド

```bash
pnpm dev      # 開発サーバー起動 (http://localhost:3000)
pnpm build    # 本番ビルド
pnpm start    # 本番サーバー起動
pnpm lint     # Biome lint(旧 next lint / ESLint から移行)
pnpm format   # Biome フォーマッタで整形(検査のみは pnpm format:check)
pnpm typecheck # TypeScript の型チェック(tsc --noEmit)
pnpm test     # Vitest(テスティングトロフィー戦略。ADR-0008参照)
pnpm scenario:draft <シナリオID>  # 既存のシナリオ本文から専用ページの下書きを作る(ADR-0016)
pnpm photo:sync <slug> [--dry-run] [--prune]  # 写真のリストを圧縮して R2 に上げ、アルバムデータを作る(ADR-0017)
```

パッケージマネージャは pnpm(`pnpm-lock.yaml` を使用、Corepack 経由で `package.json` の
`packageManager` に固定したバージョンを実行)。Node.js のバージョンは `mise.toml` で固定し、
CI もそこから読み取る([ADR-0010](docs/adr/0010-adopt-mise-for-node-version.md))。

## 技術スタック

- Next.js 16 (App Router) / React 19 / TypeScript (strict)
  - Next.js の API や規約は、インストール済みのバージョンに同梱された `node_modules/next/dist/docs/` の
    ドキュメントで確かめる(学習データの古い書き方を前提にしない)。
- Tailwind CSS 3 系 + `tailwind-merge` / `tailwindcss-animate` / `tailwindcss-animated`
- UI 部品: `@headlessui/react`, `lucide-react`, `@heroicons/react`, `react-icons`
- `flowbite` は **Tailwind プラグインとしてのみ**使用している。JS コンポーネントは import して
  いないが、プラグインが注入するフォーム要素のベーススタイル(`[type=checkbox]` 等)に
  `src/components/forms/` の UI が依存しているため削除できない
  ([ADR-0012](docs/adr/0012-tidy-dependencies.md))。
- **注意**: flowbite プラグインは `blue` パレット全体を差し替える(`blue-900` は Tailwind 既定の
  `#1e3a8a` ではなく `#233876`)。既定の色を使いたい場合はパレット名では指せないため、
  `tailwind.config.ts` の `theme.extend.colors` に名前を付ける(例: `connection-accent`)。
  `slate` など他のパレットは差し替えられていない。
- フォーム: `react-hook-form`(`trpg/charaeno-chart` の URL 入力フォームで使用)
- グラフ: `recharts`(`charaeno-chart` のレーダーチャート等)
- Markdown 描画: `react-markdown` + `remark-gfm`(専用ページを持たないシナリオ本文の表示に使用)
- MDX: `@next/mdx`(シナリオの専用ページ `src/scenarios/<slug>/content.mdx`。設定は `next.config.mjs`、
  要素と部品の対応は `src/mdx-components.tsx`)
- フローチャート: `mermaid`(シナリオの専用ページで、図のあるページでだけクライアントで読み込む)
- 写真: Cloudflare R2 に置き、`workers/photo/` の Worker で `*.workers.dev` から配信する。
  取り込みは `scripts/photo-sync.ts`(`sharp` で圧縮、`aws4fetch` で R2 に送信)。手元の PC でだけ
  動かし、ビルドと CI は生成済みのアルバムデータだけを読む
  ([ADR-0017](docs/adr/0017-store-photos-in-r2.md))。
- パスエイリアス: `@/*` → `./src/*`(`tsconfig.json`)

## ディレクトリ構成

```
src/
  app/            App Router のページ・ルート
    trpg/         TRPG向けツール群(下記参照)
    other/        写真(アルバム単位)・動画などその他コンテンツ
    blurry-blob-demo/  UI実験ページ
  components/     再利用UIコンポーネント(animata/, forms/, recharts/, scenario/ にサブ分類。
                  scenario/ はシナリオの専用ページの部品集)
  data/           静的データ(trpg/photograph/scenario/youtube 等ドメインごとにサブフォルダ)
                  scenario/ には本文Markdownの記述規約(README.md)と雛形(template.md)がある
                  photograph/albums/ の json と index.ts は pnpm photo:sync が生成する
                  (写真のリスト *.txt は git 管理外。手順と雛形は photograph/README.md・album-template.txt)
  scenarios/      シナリオ1本ごとの専用ページ(<slug>/index.tsx・content.mdx・npcs.ts)
  contexts/       React Context
  hooks/          複数の画面から使う汎用フック(`use-<用途>.ts`)
  constants/      定数(ドメイン値は dicelog.ts、UI文言は message.ts)
  utils/          純粋関数のユーティリティ(`<用途>-utils.ts` で命名)
  types/, image/
scripts/          手元で動かすスクリプト(scenario:draft、photo:sync)
workers/photo/    写真を R2 から配信する Cloudflare Worker(Next.js とは別にデプロイする)
```

### `src/app/trpg` 配下の主なツール

- `ccfolia-grep` — CCFOLIA のダイスログを解析し、キャラクター毎の成功/失敗(クトゥルフ神話TRPGは
  クリティカル/ファンブルも)を集計する。
- `charaeno-chart` — Charaeno に保存したキャラクターシート、またはいあきゃらでファイル出力したテキストの
  ステータスをレーダーチャート表示。
- `connection-table` — 「ふしぎもののけRPG ゆうやけこやけ」の人間関係(コネクション)管理表。
- `scenario` — 自作シナリオの一覧・詳細(`src/data/scenario` の Markdown を描画)。
- `replay` — YouTube のリプレイ動画/配信のまとめ。

新しいツールを追加する際も、`toolCards` / `libraryCards` のようなカード形式で `trpg/page.tsx` の
入口から辿れるようにするのがこのリポジトリの慣習。

### シナリオデータ(`src/data/scenario`)

シナリオ本文のMarkdownを追加・修正するときは、必ず
[src/data/scenario/README.md](src/data/scenario/README.md) の記述規約に従うこと
([ADR-0014](docs/adr/0014-establish-scenario-markdown-conventions.md))。セクションの順序、
NPC・神話生物のステータス表記、正気度の書式、改行の入れ方まで規約側で確定させている。

- 新規シナリオは [src/data/scenario/template.md](src/data/scenario/template.md) を
  `src/data/scenario/markdown/<slug>.md` にコピーして書き始める。
- 書いたら `src/data/scenario/scenario-list.ts` に登録する(登録しないと一覧にも詳細にも出ない)。
- 本文の描画は `react-markdown` + `remark-gfm` のみ。生HTMLは描画されず、行内改行には行末の
  半角スペース2つが必要。二次創作の著作権表記は詳細ページ側で自動付与されるため本文に書かない。
- シナリオは1本ずつ専用ページ(`src/scenarios/<slug>/`)へ移行している。専用ページがあるシナリオは
  そちらが本文の正で、`scenario-list.ts` には `markdown` の代わりに `page` を書く(元の Markdown は
  削除する)。作り方・部品・移行手順は [src/scenarios/README.md](src/scenarios/README.md) を参照
  ([ADR-0016](docs/adr/0016-scenario-pages-with-mdx.md))。表記規約は専用ページの地の文にも適用する。

## コーディング規約

- コンポーネントは PascalCase のファイル名(例: `CharacterCard.tsx`)。
- ページコンポーネント(`app/**/page.tsx` の default export)は `<機能名>Page` と命名する
  (例: `CcfoliaGrepPage`、`ScenarioDetailPage`)。`Home` のような汎用名は使わない。
- クライアントコンポーネントには先頭に `"use client"` を明示(例: `src/app/trpg/page.tsx`)。
- UI 文言は日本語が基本(TRPGコミュニティ向けの個人サイトのため)。
- スタイリングは Tailwind のユーティリティクラスを直接記述し、`clsx` / `tailwind-merge` で結合。
- 整形は Biome のフォーマッタに任せる(2スペースインデント / ダブルクォート / LF。
  [ADR-0011](docs/adr/0011-enable-biome-formatter.md))。手で整形し直さないこと。

## CI / 自動化

- Renovate による自動依存更新は運用が定着せず廃止した([ADR-0003](docs/adr/0003-drop-renovate.md))。
  依存関係の更新は当面手動で行う。
- `.github/workflows/ci.yml` — push (master) / pull_request で `pnpm install` → `pnpm lint`
  → `pnpm format:check` → `pnpm typecheck` → `pnpm test` → `pnpm build` を実行する
  ([ADR-0005](docs/adr/0005-add-ci-workflow.md))。

## テスト方針

- テスト戦略は**テスティングトロフィー**([ADR-0008](docs/adr/0008-adopt-testing-trophy-and-vitest.md))。
  静的解析(TypeScript strict / Biome)を土台に、結合テスト(React Testing Library)を主軸とし、
  複雑なロジックを持つ純粋関数にはユニットテストを書く。E2Eは現状導入していない。
- テストランナーは Vitest(`environment: "jsdom"`)。設定は `vitest.config.mts` / `vitest.setup.ts`。
- テストファイルはテスト対象と同じディレクトリに `*.test.ts(x)` として配置する(コロケーション、
  `__tests__/` のような別ツリーは作らない)。
- `describe` / `it` / `expect` は `vitest` から明示 import する(グローバル化しない)。
- カバレッジの数値目標は設定しない。個人開発のスコープに見合わない重厚なテスト基盤を
  目的化しない(`.specify/memory/constitution.md` 原則6)。

## 開発フロー(Spec-Driven Development)

このプロジェクトでは、ある程度まとまった機能追加・変更について
[spec-driven development (SDD)](docs/adr/0009-adopt-official-spec-kit-cli.md) を採用する。
[spec-kit](https://github.com/github/spec-kit) 公式CLI(`uv tool install specify-cli` で導入)を
使い、`.claude/skills/speckit-*` のスキルと `.specify/` のテンプレート・スクリプトで運用する。

spec は **画面(ルート)ごと** に作り、`specs/<番号>-<画面slug>/` を画面と1対1で対応させる
([ADR-0013](docs/adr/0013-spec-per-screen.md))。既存画面の改修では新しいディレクトリを作らず、
その画面の `spec.md` を更新する。画面に紐づかない横断的な判断(テスト戦略、CI構成など)は
spec ではなく [ADR](docs/adr/) に記録する。

1. `/speckit-specify` — 何を・なぜ作るかを `specs/<番号>-<画面slug>/spec.md` にまとめる
   (実装方法は書かない)。
2. `/speckit-plan` — 技術方針を `plan.md` に落とし込む。
3. `/speckit-tasks` — 実行可能な作業単位に分解する。
4. 必要に応じて `/speckit-clarify`(曖昧点の解消)、`/speckit-analyze`(spec/plan/tasksの整合性
   チェック)、`/speckit-checklist`(品質チェックリスト作成)を挟む。
5. `/speckit-implement` — tasks.md に沿って実装する。実装途中で仕様と乖離した既存コードがあれば
   `/speckit-converge` で残作業を棚卸しできる。
6. 必要なら [ADR](docs/adr/) に大きな技術判断を記録する。

spec/plan/tasksのテンプレートは公式のもの(英語の見出し構造、ユーザーストーリーの優先度付け
P1/P2/P3、`FR-XXX`/`SC-XXX`形式の要件・成功基準など)を使うが、実際に書く内容は日本語でよい。
小さな修正(typo、微調整、依存更新など)にはこのフローは不要。プロジェクトの原則は
[.specify/memory/constitution.md](.specify/memory/constitution.md) を参照。

## Architecture Decision Records (ADR)

技術選定や設計上の重要な判断は `docs/adr/` に ADR として記録する。新しい ADR を書く際は
`docs/adr/0001-record-architecture-decisions.md` のフォーマットに従うこと。
