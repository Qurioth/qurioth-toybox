import Flowchart from "@/components/scenario/Flowchart";
import ScenarioPage from "@/components/scenario/ScenarioPage";
import type { ScenarioInfo } from "@/data/scenario/scenario-list";
import Content from "./content.mdx";

/** 進行の流れ。本文の章立てから起こしたもの */
const PROGRESS_CHART = `flowchart TD
  prologue["プロローグ<br/>雅信の飛び降りを目撃"] --> request["桐原の依頼<br/>屋敷の遺品整理"]
  request --> house["屋敷<br/>雷雨と土砂崩れで閉じ込められる"]
  house --> f1["1階<br/>玄関ホール／リビングルーム<br/>物置／アトリエ (施錠)"]
  house --> f2["2階<br/>客室／個室／書斎／寝室"]
  f2 -- 書斎でアトリエの鍵 --> f1
  f1 -- 物置の床下収納 --> cellar["地下室<br/>魔法陣と祭壇"]
  cellar -. 魔法陣を破壊 .-> hastur["ハスターが顕現<br/>屋敷に触手が生える"]
  f1 --> princess["黄衣の眠り姫との対峙<br/>任意のタイミングで発生"]
  f2 --> princess
  cellar --> princess
  princess --> climax["クライマックス<br/>屋敷の呪いが解ける"]
  climax -- 『蒼白の仮面』を破壊 --> ed1["ED1 眠り姫の目覚め"]
  climax -- 眠り姫の耐久力が 0 --> ed2["ED2 永遠に眠る姫君"]`;

/**
 * 「狂気の王の眠り姫」の専用ページ。
 * 配色は ScenarioPage の theme(例: { accent: "#0e7490", dark: { accent: "#67e8f9" } })で、
 * レイアウトや演出はこのファイルと content.mdx で自由に決める(src/scenarios/README.md)
 */
export default function DasDornroschenDesWahnsinnigenKonigsScenario({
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
        accent: "#8a6508",
        surface: "#fdf9ec",
        border: "#e8dbb0",
        dark: { accent: "#ecc94b", surface: "#26200f", border: "#5c4d20" },
      }}
    >
      <Content />
    </ScenarioPage>
  );
}
