import type { ScenarioNpc } from "@/types/scenario-npc";

/** Agnus Dei, qui tollis peccata mundi の NPC・神話生物。NPC カードと CCFOLIA のコマはこのデータから作る */
export const npcs = {
  daichi: {
    name: "ニコラオス 上須 大地",
    kana: "ニコラオス カミス ダイチ",
    portrait: {
      src: "/images/agnus-dei-qui-tollis-peccata-mundi/daichi.webp",
      face: { x: 49, y: 10, width: 30 },
    },
    skills: [
      {
        name: "応急手当",
        value: 50,
      },
      {
        name: "芸術／製作（パイプオルガン）",
        value: 60,
      },
      {
        name: "信用",
        value: 60,
      },
      {
        name: "心理学",
        value: 80,
      },
      {
        name: "精神分析",
        value: 75,
      },
      {
        name: "説得",
        value: 60,
      },
      {
        name: "図書館",
        value: 55,
      },
      {
        name: "ほかの言語（英語）",
        value: 31,
      },
      {
        name: "歴史",
        value: 30,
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
            value: "55",
          },
          {
            label: "POW",
            value: "75",
          },
          {
            label: "DEX",
            value: "50",
          },
          {
            label: "APP",
            value: "55",
          },
          {
            label: "SIZ",
            value: "45",
          },
          {
            label: "INT",
            value: "55",
          },
          {
            label: "EDU",
            value: "70",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "10",
          },
          {
            label: "マジック・ポイント",
            value: "15",
          },
          {
            label: "移動率",
            value: "8",
          },
        ],
      },
    ],
  },
  mana: {
    name: "セシリア 空森 愛那",
    kana: "セシリア ソラモリ マナ",
    portrait: {
      src: "/images/agnus-dei-qui-tollis-peccata-mundi/mana.webp",
      face: { x: 50, y: 13, width: 34 },
    },
    skills: [
      {
        name: "運転（自動車）",
        value: 40,
      },
      {
        name: "応急手当",
        value: 50,
      },
      {
        name: "オカルト",
        value: 35,
      },
      {
        name: "聞き耳",
        value: 40,
      },
      {
        name: "経理",
        value: 55,
      },
      {
        name: "信用",
        value: 27,
      },
      {
        name: "心理学",
        value: 50,
      },
      {
        name: "人類学",
        value: 21,
      },
      {
        name: "水泳",
        value: 50,
      },
      {
        name: "精神分析",
        value: 50,
      },
      {
        name: "説得",
        value: 65,
      },
      {
        name: "登攀",
        value: 50,
      },
      {
        name: "図書館",
        value: 40,
      },
      {
        name: "ほかの言語（ラテン語）",
        value: 30,
      },
      {
        name: "歴史",
        value: 15,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "50",
          },
          {
            label: "CON",
            value: "40",
          },
          {
            label: "POW",
            value: "65",
          },
          {
            label: "DEX",
            value: "40",
          },
          {
            label: "APP",
            value: "70",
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
            value: "75",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "9",
          },
          {
            label: "マジック・ポイント",
            value: "13",
          },
          {
            label: "移動率",
            value: "7",
          },
        ],
      },
    ],
  },
  honoka: {
    name: "藤波 帆乃夏",
    kana: "フジナミ ホノカ",
    portrait: {
      src: "/images/agnus-dei-qui-tollis-peccata-mundi/honoka.webp",
      face: { x: 50, y: 12, width: 34 },
    },
    skills: [
      {
        name: "応急手当",
        value: 45,
      },
      {
        name: "隠密",
        value: 30,
      },
      {
        name: "鑑定",
        value: 35,
      },
      {
        name: "聞き耳",
        value: 50,
      },
      {
        name: "クトゥルフ神話",
        value: 5,
      },
      {
        name: "芸術／製作（ピアノ）",
        value: 40,
      },
      {
        name: "芸術／製作（歌唱）",
        value: 36,
      },
      {
        name: "自然",
        value: 20,
      },
      {
        name: "信用",
        value: 12,
      },
      {
        name: "心理学",
        value: 40,
      },
      {
        name: "水泳",
        value: 35,
      },
      {
        name: "説得",
        value: 50,
      },
      {
        name: "跳躍",
        value: 30,
      },
      {
        name: "追跡",
        value: 25,
      },
      {
        name: "登攀",
        value: 30,
      },
      {
        name: "ナビゲート",
        value: 25,
      },
      {
        name: "ほかの言語（英語）",
        value: 15,
      },
      {
        name: "目星",
        value: 35,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "50",
          },
          {
            label: "CON",
            value: "45",
          },
          {
            label: "POW",
            value: "35",
          },
          {
            label: "DEX",
            value: "50",
          },
          {
            label: "APP",
            value: "80",
          },
          {
            label: "SIZ",
            value: "50",
          },
          {
            label: "INT",
            value: "55",
          },
          {
            label: "EDU",
            value: "25",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "9",
          },
          {
            label: "マジック・ポイント",
            value: "7",
          },
          {
            label: "移動率",
            value: "8",
          },
        ],
      },
    ],
  },
  yasuhiro: {
    name: "加藤 保宏",
    kana: "カトウ ヤスヒロ",
  },
  kazuaki: {
    name: "森下 和哲",
    kana: "モリシタ カズアキ",
  },
  chthonianFirst: {
    name: "クトーニアン（第 1 齢）",
    skills: [
      {
        name: "近接戦闘",
        value: 20,
        note: "ダメージ 1D4",
      },
      {
        name: "回避",
        value: 12,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "50",
          },
          {
            label: "CON",
            value: "100",
          },
          {
            label: "POW",
            value: "20",
          },
          {
            label: "DEX",
            value: "25",
          },
          {
            label: "SIZ",
            value: "50",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "15",
          },
          {
            label: "マジック・ポイント",
            value: "4",
          },
          {
            label: "ダメージ・ボーナス",
            value: "0",
          },
          {
            label: "ビルド",
            value: "0",
          },
          {
            label: "移動",
            value: "2",
          },
          {
            label: "装甲",
            value: "1",
          },
          {
            label: "再生",
            value: "1",
          },
        ],
      },
    ],
  },
  ratThing: {
    name: "ネズミ怪物",
    skills: [
      {
        name: "近接戦闘",
        value: 35,
        note: "ダメージ 1D4+DB",
      },
      {
        name: "回避",
        value: 45,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "10",
          },
          {
            label: "CON",
            value: "35",
          },
          {
            label: "POW",
            value: "35",
          },
          {
            label: "DEX",
            value: "90",
          },
          {
            label: "SIZ",
            value: "5",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "4",
          },
          {
            label: "マジック・ポイント",
            value: "7",
          },
          {
            label: "ダメージ・ボーナス",
            value: "-2",
          },
          {
            label: "ビルド",
            value: "-2",
          },
          {
            label: "移動",
            value: "9",
          },
          {
            label: "装甲",
            value: "なし",
          },
        ],
      },
    ],
  },
  chthonianSecond: {
    name: "クトーニアン（第 2 齢）",
    skills: [
      {
        name: "近接戦闘",
        value: 30,
        note: "ダメージ 1D6 + DB",
      },
      {
        name: "回避",
        value: 15,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "100",
          },
          {
            label: "CON",
            value: "120",
          },
          {
            label: "POW",
            value: "35",
          },
          {
            label: "DEX",
            value: "30",
          },
          {
            label: "SIZ",
            value: "100",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "22",
          },
          {
            label: "マジック・ポイント",
            value: "4",
          },
          {
            label: "ダメージ・ボーナス",
            value: "+ 2D6",
          },
          {
            label: "ビルド",
            value: "3",
          },
          {
            label: "移動",
            value: "2",
          },
          {
            label: "装甲",
            value: "2",
          },
          {
            label: "再生",
            value: "2",
          },
        ],
      },
    ],
  },
} satisfies Record<string, ScenarioNpc>;
