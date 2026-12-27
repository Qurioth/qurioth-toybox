import type { ScenarioNpc } from "@/types/scenario-npc";

/** 狂気の王の眠り姫 の NPC・神話生物。NPC カードと CCFOLIA のコマはこのデータから作る */
export const npcs = {
  masanobu: {
    name: "天城 雅信",
    kana: "あまぎ まさのぶ",
    portrait: {
      src: "/images/das-dornröschen-des-wahnsinnigen-königs/masanobu.webp",
      face: { x: 50, y: 10, width: 28 },
    },
  },
  satsuki: {
    name: "天城 沙月",
    kana: "あまぎ さつき",
    portrait: {
      src: "/images/das-dornröschen-des-wahnsinnigen-königs/satsuki.webp",
      face: { x: 49, y: 11, width: 30 },
    },
  },
  yukiko: {
    name: "桐原 由紀子",
    kana: "きりはら ゆきこ",
    portrait: {
      src: "/images/das-dornröschen-des-wahnsinnigen-königs/yukiko.webp",
      face: { x: 51, y: 10, width: 28 },
    },
  },
  sleepingPrincess: {
    name: "黄衣の眠り姫",
    portrait: {
      src: "/images/das-dornröschen-des-wahnsinnigen-königs/king-in-yellow.webp",
      face: { x: 50, y: 12, width: 34 },
    },
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "110",
          },
          {
            label: "CON",
            value: "300",
          },
          {
            label: "POW",
            value: "175",
          },
          {
            label: "DEX",
            value: "120",
          },
          {
            label: "SIZ",
            value: "60",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "36",
          },
          {
            label: "マジック・ポイント",
            value: "35",
          },
          {
            label: "ダメージ・ボーナス",
            value: "+1D6",
          },
          {
            label: "ビルド",
            value: "2",
          },
          {
            label: "移動",
            value: "15",
          },
          {
            label: "装甲",
            value: "なし",
          },
          {
            label: "攻撃回数",
            value: "3（ローブ）または 1（凝視）",
          },
        ],
      },
    ],
  },
} satisfies Record<string, ScenarioNpc>;
