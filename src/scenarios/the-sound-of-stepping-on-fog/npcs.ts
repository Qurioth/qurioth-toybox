import type { ScenarioNpc } from "@/types/scenario-npc";

/** 霧を踏む音 の NPC・神話生物。NPC カードと CCFOLIA のコマはこのデータから作る */
export const npcs = {
  kirie: {
    name: "笹本 霧江",
    kana: "ササモト キリエ",
    portrait: {
      src: "/images/the-sound-of-stepping-on-fog/kirie.webp",
      face: { x: 50, y: 10, width: 28 },
    },
    skills: [
      {
        name: "応急手当",
        value: 50,
      },
      {
        name: "科学（気象学）",
        value: 45,
      },
      {
        name: "科学（地質学）",
        value: 50,
      },
      {
        name: "鑑定",
        value: 35,
      },
      {
        name: "芸術／製作（アクセサリー）",
        value: 65,
      },
      {
        name: "自然",
        value: 40,
      },
      {
        name: "乗馬",
        value: 35,
      },
      {
        name: "信用",
        value: 18,
      },
      {
        name: "水泳",
        value: 50,
      },
      {
        name: "図書館",
        value: 50,
      },
      {
        name: "他の言語（英語）",
        value: 50,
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
            value: "45",
          },
          {
            label: "CON",
            value: "35",
          },
          {
            label: "POW",
            value: "70",
          },
          {
            label: "DEX",
            value: "60",
          },
          {
            label: "APP",
            value: "50",
          },
          {
            label: "SIZ",
            value: "55",
          },
          {
            label: "INT",
            value: "70",
          },
          {
            label: "EDU",
            value: "70",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "9",
          },
          {
            label: "マジック・ポイント",
            value: "14",
          },
          {
            label: "正気度",
            value: "70",
          },
          {
            label: "幸運",
            value: "50",
          },
          {
            label: "ダメージ・ボーナス",
            value: "+0",
          },
          {
            label: "ビルド",
            value: "0",
          },
          {
            label: "移動率",
            value: "8",
          },
        ],
      },
    ],
  },
  sogen: {
    name: "氷川 宗玄",
    kana: "ヒカワ ソウゲン",
    portrait: {
      src: "/images/the-sound-of-stepping-on-fog/sogen.webp",
      face: { x: 49, y: 8, width: 26 },
    },
  },
  toichiro: {
    name: "柊 藤一郎",
    kana: "ヒイラギ トウイチロウ",
    portrait: {
      src: "/images/the-sound-of-stepping-on-fog/toichiro.webp",
      face: { x: 50, y: 9, width: 26 },
    },
  },
} satisfies Record<string, ScenarioNpc>;
