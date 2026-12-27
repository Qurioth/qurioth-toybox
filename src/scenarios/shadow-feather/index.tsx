import Flowchart from "@/components/scenario/Flowchart";
import ScenarioPage from "@/components/scenario/ScenarioPage";
import type { ScenarioInfo } from "@/data/scenario/scenario-list";
import Content from "./content.mdx";

/** 進行の流れ。本文の章立てから起こしたもの */
const PROGRESS_CHART = `flowchart TD
  intro["シナリオの導入<br/>悪夢の後、どこか冷たい日常"] --> world["影の世界<br/>水も風もなく、鏡に映らない"]
  world --> mai["舞との合流<br/>他の探索者とも合流する"]
  mai -.-> town["商店街<br/>装備を購入できる"]
  mai -.-> outside["町の外<br/>もとの道に戻ってしまう"]
  mai --> ruin["廃墟<br/>アドゥムブラリの拷問施設"]
  town -.-> ruin
  ruin --> floors["廃墟の探索<br/>1階: 受付・スタッフルーム・中庭<br/>2階: レストラン・多目的ホール<br/>3階: 客室のメモで帰還方法を知る"]
  floors --> climax["クライマックス<br/>プールで溺れて帰還を試みる<br/>またはアドゥムブラリと対峙"]
  floors -.-> ed3["ED3 影の世界の住人<br/>(食事をして INT に失敗)"]
  climax --> ed1["ED1 光射す世界への帰還"]
  climax --> ed2["ED2 影を連れ帰る<br/>(舞を連れ帰る)"]
  ed1 ~~~ ed4["ED4 水底の目覚め<br/>(罪を犯していた)"]
  climax -.-> ed4`;

/**
 * 「影の羽」の専用ページ。
 * 配色は ScenarioPage の theme(例: { accent: "#0e7490", dark: { accent: "#67e8f9" } })で、
 * レイアウトや演出はこのファイルと content.mdx で自由に決める(src/scenarios/README.md)
 */
export default function ShadowFeatherScenario({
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
        accent: "#554c86",
        surface: "#f5f4fa",
        border: "#d3cfe6",
        dark: { accent: "#b3aae0", surface: "#1b1926", border: "#403a5c" },
      }}
    >
      <Content />
    </ScenarioPage>
  );
}
