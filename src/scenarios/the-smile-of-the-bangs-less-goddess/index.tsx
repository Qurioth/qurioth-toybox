import Flowchart from "@/components/scenario/Flowchart";
import ScenarioPage from "@/components/scenario/ScenarioPage";
import type { ScenarioInfo } from "@/data/scenario/scenario-list";
import Content from "./content.mdx";

/** 進行の流れ。本文の章立てから起こしたもの */
const PROGRESS_CHART = `flowchart TD
  intro["シナリオの導入<br/>A: 自家用車／B: 深夜の高速バス<br/>渡舟が空から落ちてくる"] --> attack["高速道路での襲撃<br/>深きものとミ＝ゴ"]
  attack -- 3 ターン目に門の創造 --> bone["骨塚<br/>トランクケース・手帳・『食屍鬼写本』"]
  bone --> carry["食屍鬼の運搬路<br/>渡舟を取り戻す"]
  carry --> cage["贄の檻<br/>『骨の鍵』・贄の女・デシュ"]
  carry --> altar["祭壇の間<br/>壁画"]
  cage <--> altar
  cage --> hall["大空洞<br/>モルディギアンの食事"]
  altar --> hall
  bone -.-> ed5["ED5 食屍鬼の道<br/>(写本で食屍鬼と取引)"]
  hall --> climax["クライマックス<br/>気を引き、棺から心臓を取り戻す"]
  climax -.-> ed2["ED2 納骨堂の神は喰らい続ける<br/>(心臓が喰われる・潰れる)"]
  climax --> chant["渡舟の詠唱が完了"]
  chant --> ed1["ED1 前髪なき女神の微笑み<br/>(ケースあり)"]
  chant --> ed3["ED3 幾万の死に一生を得る<br/>(光へ引き込む)"]
  chant -.-> ed4["ED4 納骨堂に忘れられた男<br/>(ケースなし)"]
  ed1 ~~~ ed4
  ed5 ~~~ hall`;

/**
 * 「前髪なき女神の微笑み」の専用ページ。
 * 配色は ScenarioPage の theme(例: { accent: "#0e7490", dark: { accent: "#67e8f9" } })で、
 * レイアウトや演出はこのファイルと content.mdx で自由に決める(src/scenarios/README.md)
 */
export default function TheSmileOfTheBangsLessGoddessScenario({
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
        accent: "#80601a",
        surface: "#f8f7f2",
        border: "#ddd5bd",
        dark: { accent: "#dfbd6e", surface: "#1b1f30", border: "#434866" },
      }}
    >
      <Content />
    </ScenarioPage>
  );
}
