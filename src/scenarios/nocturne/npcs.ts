import type { ScenarioNpc } from "@/types/scenario-npc";

/** 夜想曲 の NPC・神話生物。NPC カードと CCFOLIA のコマはこのデータから作る */
export const npcs = {
  aki: {
    name: "黒戸 亜記",
    kana: "クロト アキ",
    portrait: {
      src: "/images/nocturne/aki.webp",
      face: { x: 49, y: 11, width: 30 },
    },
    skills: [
      {
        name: "言いくるめ",
        value: 55,
      },
      {
        name: "聞き耳",
        value: 70,
      },
      {
        name: "芸術／製作（写真術）",
        value: 50,
      },
      {
        name: "芸術／製作（オタ芸）",
        value: 65,
      },
      {
        name: "芸術／製作（作曲）",
        value: 50,
      },
      {
        name: "コンピューター",
        value: 75,
      },
      {
        name: "信用",
        value: 5,
      },
      {
        name: "電気修理",
        value: 40,
      },
      {
        name: "図書館",
        value: 70,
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
            value: "35",
          },
          {
            label: "POW",
            value: "70",
          },
          {
            label: "DEX",
            value: "55",
          },
          {
            label: "APP",
            value: "50",
          },
          {
            label: "SIZ",
            value: "70",
          },
          {
            label: "INT",
            value: "70",
          },
          {
            label: "EDU",
            value: "65",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "10",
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
            value: "70",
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
            value: "7",
          },
        ],
      },
    ],
  },
  kagetsu: {
    name: "葉草 夏月",
    kana: "ハグサ カゲツ",
    portrait: {
      src: "/images/nocturne/kagetsu.webp",
      face: { x: 51, y: 10, width: 30 },
    },
    skills: [
      {
        name: "言いくるめ",
        value: 55,
      },
      {
        name: "運転（自動車）",
        value: 50,
      },
      {
        name: "応急手当",
        value: 50,
      },
      {
        name: "信用",
        value: 15,
      },
      {
        name: "精神分析",
        value: 60,
      },
      {
        name: "近接戦闘（格闘）",
        value: 55,
      },
      {
        name: "追跡",
        value: 70,
      },
      {
        name: "図書館",
        value: 50,
      },
      {
        name: "ほかの言語（ヘビ語）",
        value: 41,
      },
      {
        name: "目星",
        value: 55,
      },
      {
        name: "歴史",
        value: 60,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "70",
          },
          {
            label: "CON",
            value: "65",
          },
          {
            label: "POW",
            value: "65",
          },
          {
            label: "DEX",
            value: "70",
          },
          {
            label: "APP",
            value: "35",
          },
          {
            label: "SIZ",
            value: "85",
          },
          {
            label: "INT",
            value: "75",
          },
          {
            label: "EDU",
            value: "60",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "15",
          },
          {
            label: "マジック・ポイント",
            value: "13",
          },
          {
            label: "正気度",
            value: "0",
          },
          {
            label: "幸運",
            value: "65",
          },
          {
            label: "ダメージ・ボーナス",
            value: "+1D4",
          },
          {
            label: "ビルド",
            value: "1",
          },
          {
            label: "移動率",
            value: "7",
          },
        ],
      },
    ],
  },
  misago: {
    name: "出雲 美砂 / Misago",
    kana: "イズモ ミサゴ",
    portrait: {
      src: "/images/nocturne/misago.webp",
      face: { x: 50, y: 12, width: 32 },
    },
    skills: [
      {
        name: "隠密",
        value: 40,
      },
      {
        name: "クトゥルフ神話",
        value: 1,
      },
      {
        name: "芸術／製作（歌唱）",
        value: 85,
      },
      {
        name: "芸術／製作（作詞）",
        value: 65,
      },
      {
        name: "信用",
        value: 40,
      },
      {
        name: "精神分析",
        value: 51,
      },
      {
        name: "説得",
        value: 50,
      },
      {
        name: "変装",
        value: 55,
      },
      {
        name: "ほかの言語（英語）",
        value: 31,
      },
      {
        name: "魅惑",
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
            value: "60",
          },
          {
            label: "POW",
            value: "60",
          },
          {
            label: "DEX",
            value: "50",
          },
          {
            label: "APP",
            value: "75",
          },
          {
            label: "SIZ",
            value: "60",
          },
          {
            label: "INT",
            value: "90",
          },
          {
            label: "EDU",
            value: "75",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "12",
          },
          {
            label: "マジック・ポイント",
            value: "12",
          },
          {
            label: "正気度",
            value: "52",
          },
          {
            label: "幸運",
            value: "60",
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
            value: "7",
          },
        ],
      },
    ],
  },
  nagare: {
    name: "芽句 流",
    kana: "メク ナガレ",
    portrait: {
      src: "/images/nocturne/nagare.webp",
      face: { x: 48, y: 10, width: 28 },
    },
    skills: [
      {
        name: "機械修理",
        value: 30,
      },
      {
        name: "聞き耳",
        value: 80,
      },
      {
        name: "クトゥルフ神話",
        value: 20,
      },
      {
        name: "芸術／製作（ピアノ）",
        value: 85,
      },
      {
        name: "芸術／製作（作曲）",
        value: 85,
      },
      {
        name: "信用",
        value: 60,
      },
      {
        name: "説得",
        value: 70,
      },
      {
        name: "電気修理",
        value: 50,
      },
      {
        name: "図書館",
        value: 80,
      },
      {
        name: "ほかの言語（英語）",
        value: 81,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "55",
          },
          {
            label: "CON",
            value: "50",
          },
          {
            label: "POW",
            value: "55",
          },
          {
            label: "DEX",
            value: "65",
          },
          {
            label: "APP",
            value: "55",
          },
          {
            label: "SIZ",
            value: "60",
          },
          {
            label: "INT",
            value: "90",
          },
          {
            label: "EDU",
            value: "90",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "11",
          },
          {
            label: "マジック・ポイント",
            value: "11",
          },
          {
            label: "正気度",
            value: "0",
          },
          {
            label: "幸運",
            value: "55",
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
  yasuna: {
    name: "守部 保奈",
    kana: "モリベ ヤスナ",
    portrait: {
      src: "/images/nocturne/yasuna.webp",
      face: { x: 50, y: 12, width: 32 },
    },
  },
  formlessSpawn: {
    name: "ツァトゥグァの無形の落とし子",
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "90",
          },
          {
            label: "CON",
            value: "50",
          },
          {
            label: "POW",
            value: "50",
          },
          {
            label: "DEX",
            value: "95",
          },
          {
            label: "SIZ",
            value: "120",
          },
          {
            label: "INT",
            value: "65",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "17",
          },
          {
            label: "ダメージ・ボーナス",
            value: "+2D6",
          },
        ],
      },
    ],
  },
  darkYoung: {
    name: "黒い仔山羊",
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "220",
          },
          {
            label: "CON",
            value: "165",
          },
          {
            label: "POW",
            value: "90",
          },
          {
            label: "DEX",
            value: "80",
          },
          {
            label: "SIZ",
            value: "425",
          },
          {
            label: "INT",
            value: "70",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "30",
          },
        ],
      },
    ],
  },
} satisfies Record<string, ScenarioNpc>;
