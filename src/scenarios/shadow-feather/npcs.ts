import type { ScenarioNpc } from "@/types/scenario-npc";

/** 影の羽 の NPC・神話生物。NPC カードと CCFOLIA のコマはこのデータから作る */
export const npcs = {
  mai: {
    name: "野倉 舞",
    kana: "ノグラ マイ",
    portrait: {
      src: "/images/shadow-feather/mai.webp",
      face: { x: 49, y: 11, width: 30 },
    },
    skills: [
      {
        name: "オカルト",
        value: 45,
      },
      {
        name: "隠密",
        value: 40,
      },
      {
        name: "回避",
        value: 45,
      },
      {
        name: "クトゥルフ神話",
        value: 21,
      },
      {
        name: "芸術／製作（人形）",
        value: 45,
      },
      {
        name: "考古学",
        value: 31,
      },
      {
        name: "信用",
        value: 17,
      },
      {
        name: "人類学",
        value: 31,
      },
      {
        name: "水泳",
        value: 30,
      },
      {
        name: "図書館",
        value: 30,
      },
      {
        name: "ほかの言語（英語）",
        value: 21,
      },
      {
        name: "魅惑",
        value: 65,
      },
      {
        name: "目星",
        value: 55,
      },
      {
        name: "歴史",
        value: 35,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "25",
          },
          {
            label: "CON",
            value: "50",
          },
          {
            label: "POW",
            value: "45",
          },
          {
            label: "DEX",
            value: "70",
          },
          {
            label: "APP",
            value: "90",
          },
          {
            label: "SIZ",
            value: "55",
          },
          {
            label: "INT",
            value: "75",
          },
          {
            label: "EDU",
            value: "40",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "10",
          },
          {
            label: "マジック・ポイント",
            value: "9",
          },
          {
            label: "正気度",
            value: "31",
          },
          {
            label: "幸運",
            value: "45",
          },
          {
            label: "ダメージ・ボーナス",
            value: "-1",
          },
          {
            label: "ビルド",
            value: "-1",
          },
          {
            label: "移動率",
            value: "8",
          },
        ],
      },
    ],
  },
  mynoghra: {
    name: "マイノグーラ",
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "100",
          },
          {
            label: "DEX",
            value: "100",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "70",
          },
          {
            label: "攻撃回数",
            value: "4",
          },
        ],
      },
    ],
    skills: [
      {
        name: "からめ捕り（mnvr）",
        value: 70,
      },
      {
        name: "キス",
        value: 70,
      },
    ],
  },
  adumbrali: {
    name: "アドゥムブラリ",
    stats: [
      {
        abilities: [],
        derived: [
          {
            label: "耐久力",
            value: "21",
          },
        ],
      },
    ],
    skills: [
      {
        name: "繊維状突起",
        value: 30,
        note: "ダメージ: 3D10 の STR および CON 吸収",
      },
    ],
  },
} satisfies Record<string, ScenarioNpc>;
