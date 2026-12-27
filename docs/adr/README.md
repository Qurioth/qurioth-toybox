# Architecture Decision Records (ADR)

このディレクトリには、本プロジェクトの重要な技術的・設計的な意思決定を記録する。

## いつ書くか

次のどちらかに当てはまるときだけ書く。

- 後戻りにコストがかかる判断をしたとき(技術選定、データの持ち方、外部サービスの採用など)
- 理由を知らないと、後から誤って「直して」しまいそうな判断をしたとき

コードのコメントや対象ディレクトリの README で足りるものは、そちらに書く。typo修正や依存パッケージの
更新など、影響の小さい変更には不要。

## 書き方

1. `docs/adr/0001-record-architecture-decisions.md` をコピーしてテンプレートとして使う。
   背景・決定・却下した案と理由に絞り、30行程度を目安にする。
2. ファイル名は `NNNN-短い-タイトル.md`(4桁連番 + kebab-case)。
3. ステータスは `Proposed` / `Accepted` / `Deprecated` / `Superseded by ADR-000X` のいずれか。
4. 一度 `Accepted` になった ADR の本文は基本的に変更しない。判断が変わったら新しい ADR を書き、
   古い ADR のステータスを `Superseded by ADR-000X` に更新する。

## 一覧

| ID | タイトル | ステータス |
| --- | --- | --- |
| [0001](0001-record-architecture-decisions.md) | Architecture Decision Recordを記録する | Accepted |
| [0002](0002-adopt-spec-driven-development.md) | Spec-Driven Development (spec-kit) を導入する | Superseded by [ADR-0009](0009-adopt-official-spec-kit-cli.md) |
| [0003](0003-drop-renovate.md) | Renovateによる依存関係自動更新を廃止する | Accepted |
| [0004](0004-migrate-yarn-to-pnpm.md) | パッケージマネージャをyarnからpnpmに移行する | Accepted |
| [0005](0005-add-ci-workflow.md) | lint/buildを実行するCIワークフローを追加する | Accepted |
| [0006](0006-migrate-eslint-to-biome.md) | ESLint (next lint) からBiomeに移行する | Accepted |
| [0007](0007-enable-biome-recommended-lint.md) | Biomeのrecommendedプリセットを有効化する | Accepted |
| [0008](0008-adopt-testing-trophy-and-vitest.md) | テスト戦略にテスティングトロフィー、テストランナーにVitestを採用する | Accepted |
| [0009](0009-adopt-official-spec-kit-cli.md) | spec-kit公式CLIを導入し、手動再現していたSDD構成を置き換える | Superseded by [ADR-0019](0019-drop-spec-kit.md) |
| [0010](0010-adopt-mise-for-node-version.md) | Node.jsのバージョン管理にmiseを採用する | Accepted |
| [0011](0011-enable-biome-formatter.md) | Biomeのフォーマッタを有効化する | Accepted |
| [0012](0012-tidy-dependencies.md) | 依存関係を棚卸しし、未使用パッケージの削除と区分の是正を行う | Accepted |
| [0013](0013-spec-per-screen.md) | specの単位を「機能ごと」から「画面ごと」に変更する | Superseded by [ADR-0019](0019-drop-spec-kit.md) |
| [0014](0014-establish-scenario-markdown-conventions.md) | シナリオMarkdownの記述規約を定め、src/data/scenario/README.md に集約する | Accepted |
| [0015](0015-structure-scenario-markdown-for-display.md) | シナリオ本文はMarkdownを正とし、記述規約に沿って構造化して表示する | Superseded by [ADR-0016](0016-scenario-pages-with-mdx.md) |
| [0016](0016-scenario-pages-with-mdx.md) | シナリオごとの専用ページをMDXで作り、共通の部品集で組み立てる | Accepted |
| [0017](0017-store-photos-in-r2.md) | 写真を Cloudflare R2 に置き、手元のリストから圧縮して取り込む | Accepted |
| [0018](0018-dependency-update-2026-12.md) | 2026年12月の依存更新で、上げなかったメジャー版と Corepack の入れ方を決める | Accepted |
| [0019](0019-drop-spec-kit.md) | spec-kit と画面ごとの spec を廃止する | Accepted |
| [0020](0020-shader-scenario-covers.md) | トップページのシナリオの表紙を Paper Shaders で描き、写真は動かさない | Accepted |
