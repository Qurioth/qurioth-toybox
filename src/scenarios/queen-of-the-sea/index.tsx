import Flowchart from "@/components/scenario/Flowchart";
import ScenarioPage from "@/components/scenario/ScenarioPage";
import type { ScenarioInfo } from "@/data/scenario/scenario-list";
import Content from "./content.mdx";

/** 進行の流れ。本文の章立てから起こしたもの */
const PROGRESS_CHART = `flowchart TD
  opening["オープニングフェイズ<br/>ユニットシートと自己紹介"] --> start["アイドルスタート<br/>獺辺からイベントの依頼"]
  start --> cycle1["ドラマフェイズ 1サイクル目<br/>普段通りの仕事<br/>ランダムイベント"]
  cycle1 --> cycle2["ドラマフェイズ 2サイクル目<br/>「動物」に関する仕事<br/>動物仕事表"]
  cycle1 -. ショーの練習をする .-> practice["シャチショー練習ルール<br/>登場条件とアイドルリンク"]
  cycle2 -. ショーの練習をする .-> practice
  cycle2 --> key["キーパーソンフェイズ<br/>ルチアに認められる"]
  practice -. 登場できる .-> key
  key --> first["オンステージフェイズ 前半<br/>あいさつ／ニライ・カナイ／館内案内"]
  first --> interval["幕間<br/>後半プレッシャーを公開"]
  interval --> second["オンステージフェイズ 後半<br/>ペンギン／ルチアと共演<br/>キラー・ホエール"]
  second --> result["リザルトフェイズ<br/>エピローグ"]`;

/**
 * 「Queen of the Sea」の専用ページ。
 * 配色は ScenarioPage の theme(例: { accent: "#0e7490", dark: { accent: "#67e8f9" } })で、
 * レイアウトや演出はこのファイルと content.mdx で自由に決める(src/scenarios/README.md)
 */
export default function QueenOfTheSeaScenario({
  scenario,
}: {
  scenario: ScenarioInfo;
}) {
  return (
    <ScenarioPage
      scenario={scenario}
      toc="left"
      aside={{
        label: "進行の流れ",
        content: <Flowchart chart={PROGRESS_CHART} fit />,
      }}
      theme={{
        accent: "#0a5fae",
        surface: "#f0f8fd",
        border: "#bfdcf0",
        dark: { accent: "#7cc7f5", surface: "#0f2135", border: "#28486a" },
      }}
    >
      <Content />
    </ScenarioPage>
  );
}
