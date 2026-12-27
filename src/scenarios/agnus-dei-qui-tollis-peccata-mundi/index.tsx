import Flowchart from "@/components/scenario/Flowchart";
import ScenarioPage from "@/components/scenario/ScenarioPage";
import type { ScenarioInfo } from "@/data/scenario/scenario-list";
import Content from "./content.mdx";

/** 進行の流れ。本文の章立てから起こしたもの */
const PROGRESS_CHART = `flowchart TD
  intro["シナリオの導入<br/>神父の説教とセシリアの依頼"] --> church["教会<br/>神父の書斎・礼拝堂"]
  church --> quake["地震・工事現場<br/>頻発する揺れと緩い地盤"]
  quake --> research["調査 (順不同)<br/>孤児院／警察署／小学校<br/>町の住民からの証言"]
  research --> ruin["廃墟<br/>汚れたシール帳"]
  ruin --> cave["洞穴<br/>ランダムイベント"]
  cave --> depth["洞穴の奥<br/>帆乃夏を保護・『グハーン断章』"]
  depth --> back["帰り道<br/>クトーニアン（第 2 齢）"]
  back --> climax["クライマックス<br/>教会でニコラオス神父と対峙"]
  climax -. 招来前に殺害 .-> ed2["ED2 地下に残るもの"]
  climax --> shudde["シュド・メルの招来"]
  shudde -- 呪文で退散 --> cast["キャスティングロール<br/>成功: 教会が崩れ脱出<br/>失敗: 津波に飲まれる"]
  cast --> ed1["ED1 沈みゆく祈り"]
  shudde -- 地盤を破壊 --> ed3["ED3 地盤沈下発生！<br/>今日も一日ご安全に"]`;

/**
 * 「Agnus Dei, qui tollis peccata mundi」の専用ページ。
 * 配色は ScenarioPage の theme(例: { accent: "#0e7490", dark: { accent: "#67e8f9" } })で、
 * レイアウトや演出はこのファイルと content.mdx で自由に決める(src/scenarios/README.md)
 */
export default function AgnusDeiQuiTollisPeccataMundiScenario({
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
        accent: "#7a1f33",
        surface: "#fbf5f3",
        border: "#e6d2cc",
        dark: { accent: "#e3b95e", surface: "#241a1f", border: "#553c45" },
      }}
    >
      <Content />
    </ScenarioPage>
  );
}
