import Flowchart from "@/components/scenario/Flowchart";
import ScenarioPage from "@/components/scenario/ScenarioPage";
import type { ScenarioInfo } from "@/data/scenario/scenario-list";
import Content from "./content.mdx";

/** 進行の流れ。本文の章立てから起こしたもの */
const PROGRESS_CHART = `flowchart TD
  intro["シナリオの導入<br/>霧江から両親捜しの相談"] --> stone["石のアクセサリー<br/>『黒霜石』は霧凪村の石"]
  stone --> village["霧凪村<br/>2 泊 3 日の旅行"]
  village --> research["村での探索 (順不同)<br/>道の駅／喫茶店／郷土資料館<br/>採掘場／伊天耶神社"]
  research --> first["霧江の失踪 (1日目の夜)<br/>風に乗って空を歩く"]
  first --> second["2 度目の失踪 (2日目の夜)<br/>氷川家の方角へ消える"]
  research -. 失踪前に訪れる .-> early["氷川家<br/>宗玄と対面する"]
  early -. 村を出ようとすると吹雪 .-> hikawa
  second --> hikawa["氷川家<br/>凍りついた使用人たち・蔵"]
  hikawa --> climax["地下室 (クライマックス)<br/>宗玄がイタクァの落とし子に変貌"]
  climax -- 霧江を助け出す --> chase["チェイス<br/>横穴を抜けて断崖へ"]
  chase --> escape["脱出<br/>『黒霜石』で霧の中へ降りる"]
  escape --> ed1["ED1 霧の中の階段"]
  climax -. 霧江をおいて逃げる .-> ed2["ED2 霧の中に響く吠え声"]`;

/**
 * 「霧を踏む音」の専用ページ。
 * 配色は ScenarioPage の theme(例: { accent: "#0e7490", dark: { accent: "#67e8f9" } })で、
 * レイアウトや演出はこのファイルと content.mdx で自由に決める(src/scenarios/README.md)
 */
export default function TheSoundOfSteppingOnFogScenario({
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
        accent: "#3f6473",
        surface: "#f2f6f7",
        border: "#c9d8dd",
        dark: { accent: "#9fc6d3", surface: "#172126", border: "#38505a" },
      }}
    >
      <Content />
    </ScenarioPage>
  );
}
