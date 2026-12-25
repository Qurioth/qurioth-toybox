# 0019. spec-kit と画面ごとの spec を廃止する

## ステータス

Accepted

## 日付

2026-12-25

## コンテキスト

[ADR-0009](0009-adopt-official-spec-kit-cli.md) で spec-kit を導入し、
[ADR-0013](0013-spec-per-screen.md) で画面ごとに `specs/` を維持してきた。しかし一人で開発しており、
書いた spec をオーナーが読み返すことはほとんどなかった。spec-kit のスキル・テンプレートと `specs/` は
合わせて約1.2万行になり、改修のたびに更新する手間だけが残っていた。

## 決定

- `.claude/skills/speckit-*`、`.specify/`、`specs/` を削除する。
- まとまった変更の方針は、プランモードなどで実装前に確かめる。計画の文書はリポジトリに残さない。
- 後から必要になる知識は、使う場所の近くに置く。
  - 実装の理由や「あえてやらないこと」: コードのコメント
  - 手順や書式: 対象ディレクトリの README
  - 後戻りにコストがかかる判断: ADR
- `specs/` にしかなかったもののうち、CCFOLIA のコマの形式と専用ページの確認項目は
  [src/scenarios/README.md](../../src/scenarios/README.md)、写真の初回準備は
  [src/data/photograph/README.md](../../src/data/photograph/README.md) に移した。

却下した案:

- `spec.md` だけ残す: 読まれないまま更新の手間が残り、実装とのずれにも気づきにくい。
- ADR も廃止する: 却下した案と理由はコードから読み取れず、同じ検討を繰り返すことになる。

## 影響・トレードオフ

- 画面の仕様を1か所で読める文書はなくなる。現在の振る舞いはコードとテストで確かめる。
- 過去の spec は git の履歴で読める(`git show 270fd98:specs/005-scenario/spec.md` など)。以前の ADR に
  出てくる `specs/` や `.specify/` のパスも、履歴の中のものを指す。
