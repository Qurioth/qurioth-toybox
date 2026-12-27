import Flowchart from "@/components/scenario/Flowchart";
import ScenarioPage from "@/components/scenario/ScenarioPage";
import type { ScenarioInfo } from "@/data/scenario/scenario-list";
import Content from "./content.mdx";

/** 進行の流れ。本文の章立てから起こしたもの */
const PROGRESS_CHART = `flowchart TD
  intro["シナリオの導入<br/>駅で男性とぶつかる"] --> fog["霧に包まれた駅"]
  fog --> station["駅構内<br/>行先板／改札・出口<br/>切符売場／駅長室"]
  station -- 切符をもらう --> platform["ホーム<br/>6666号に乗車"]
  platform --> car["客車<br/>眠る女性 Elle"]
  car --> wing["巨大な羽音<br/>列車を速くし、守る"]
  wing --> engine["運転室<br/>Stefano と火室"]
  wing --> cargo["貨物室<br/>武器・黒い木箱"]
  engine --> chase["シャンタク鳥戦<br/>チェイス 7 マス<br/>4: 落石／6: 崩れかけた鉄橋"]
  cargo --> chase
  cargo -. 黒い木箱を開ける .-> gaunt["夜鬼との戦闘<br/>シャンタク鳥は逃げる"]
  chase -- 逃げ切る --> mundo["Mundo de Sueños<br/>Galley の問い"]
  gaunt -.-> mundo
  chase -. 列車の大破 .-> ed3["ED3 谷底に門は開く"]
  mundo -- 帰る --> passage["帰還の通路"]
  mundo -- 残る --> ed2["ED2 Welcome to<br/>Mundo de Sueños."]
  passage --> ed1["ED1 夢の終着駅"]
  passage -. 振り返る .-> ed3`;

/**
 * 「Silent Journey」の専用ページ。
 * 配色は ScenarioPage の theme(例: { accent: "#0e7490", dark: { accent: "#67e8f9" } })で、
 * レイアウトや演出はこのファイルと content.mdx で自由に決める(src/scenarios/README.md)
 */
export default function SilentJourneyScenario({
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
        accent: "#8a5a14",
        surface: "#faf7f0",
        border: "#e2d5bb",
        dark: { accent: "#e8b45c", surface: "#18221e", border: "#3d5047" },
      }}
    >
      <Content />
    </ScenarioPage>
  );
}
