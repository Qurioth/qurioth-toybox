import Flowchart from "@/components/scenario/Flowchart";
import ScenarioPage from "@/components/scenario/ScenarioPage";
import type { ScenarioInfo } from "@/data/scenario/scenario-list";
import Content from "./content.mdx";

/** 進行の流れ。本文の章立てから起こしたもの */
const PROGRESS_CHART = `flowchart TD
  intro["シナリオの導入<br/>黒戸から初ライブに誘われる"] --> kuroto["黒戸の入院 (ライブ 3 日前)<br/>眠り山羊病・葉草の名刺"]
  kuroto --> research["調査 (順不同)<br/>ニュースと行方不明事件<br/>Misago の歌／ライブについて"]
  research --> misago["Misago に会う<br/>葉草の取材に同行、芽句も居合わせる"]
  misago --> house["芽句の家<br/>『エイボンの書』・日記・音源"]
  house --> wayback["帰り道<br/>無形の落とし子に遭遇"]
  wayback --> venue["ライブ会場<br/>野外ステージ・雑木林"]
  research -. 美砂の母を探す .-> mother["守部 保奈と出会う"]
  mother -.-> eve
  venue --> eve["ライブ前日の夜<br/>負傷した葉草と呪文・ナイフ・毒"]
  eve --> climax["クライマックス<br/>初ライブ「朔の逆月」<br/>芽句と無形の落とし子との戦闘"]
  climax --> ed1["ED1 朔夜に響く歌声<br/>(ライブを成功させる)"]
  climax --> ed2["ED2 朔月は輝く<br/>(ライブを中止させる)"]
  climax -.-> ed3["ED3 黒き者は蠢き続ける<br/>(落とし子を退散できない)"]
  climax -.-> ed4["ED4 黒雲は留まることを知らず<br/>(6 ターン目に招来)"]
  ed1 ~~~ ed3
  ed2 ~~~ ed4`;

/**
 * 「夜想曲」の専用ページ。
 * 配色は ScenarioPage の theme(例: { accent: "#0e7490", dark: { accent: "#67e8f9" } })で、
 * レイアウトや演出はこのファイルと content.mdx で自由に決める(src/scenarios/README.md)
 */
export default function NocturneScenario({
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
        accent: "#5b3fb5",
        surface: "#f5f3fc",
        border: "#d5ccef",
        dark: { accent: "#b9a5f2", surface: "#1a1730", border: "#3f3768" },
      }}
    >
      <Content />
    </ScenarioPage>
  );
}
