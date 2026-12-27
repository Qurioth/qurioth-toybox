import Flowchart from "@/components/scenario/Flowchart";
import ScenarioPage from "@/components/scenario/ScenarioPage";
import type { ScenarioInfo } from "@/data/scenario/scenario-list";
import Content from "./content.mdx";

/** 進行の流れ。本文の章立てから起こしたもの */
const PROGRESS_CHART = `flowchart TD
  intro["シナリオの導入<br/>古尾家へ向かう"] -.-> voice["近所の声<br/>夫婦喧嘩と生ゴミの臭い"]
  intro --> home["古尾家<br/>路凪が出迎える"]
  voice -.-> home
  home --> locked["家の中<br/>玄関の扉が閉まり閉じ込められる"]
  locked --> search["探索 (順不同)<br/>キッチン／寝室／子供部屋<br/>リビング・ダイニング"]
  search -. 戦闘技能があれば .-> veranda["ベランダ<br/>イゴーロナクの従者"]
  veranda -.-> hand
  search --> hand["イゴーロナクの手<br/>リビングのテーブルに現れる"]
  hand -. 省略可 .-> visitor["インターホン<br/>瑠香と夏月が訪れる"]
  visitor -.-> climax
  hand --> climax["クライマックス<br/>イゴーロナクが顕現する"]
  climax --> ed1["ED1 呪われた宴の終焉<br/>(手を破壊し路凪が生存)"]
  climax --> ed2["ED2 失われた食事処<br/>(退散したが路凪が死亡)"]
  climax -.-> ed3["ED3 閉じられた口蓋<br/>(逃亡・死亡し NPC が退散)"]
  climax -.-> ed4["ED4 邪な口は次に何を喰らう<br/>(退散できない)"]
  ed1 ~~~ ed3
  ed2 ~~~ ed4`;

/**
 * 「蠢く口蓋」の専用ページ。
 * 配色は ScenarioPage の theme(例: { accent: "#0e7490", dark: { accent: "#67e8f9" } })で、
 * レイアウトや演出はこのファイルと content.mdx で自由に決める(src/scenarios/README.md)
 */
export default function PalateOfTheCrawlingScenario({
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
        accent: "#9b2c3f",
        surface: "#fcf4f4",
        border: "#ecd0d2",
        dark: { accent: "#f0a0a8", surface: "#29171b", border: "#5f343c" },
      }}
    >
      <Content />
    </ScenarioPage>
  );
}
