import type { ScenarioNpc } from "@/types/scenario-npc";

/** 蠢く口蓋 の NPC・神話生物。NPC カードと CCFOLIA のコマはこのデータから作る */
export const npcs = {
  rona: {
    name: "古尾 路凪",
    kana: "フルオ ロナ",
    portrait: {
      src: "/images/palate-of-the-crawling/rona.webp",
      face: { x: 50, y: 12, width: 32 },
    },
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "30",
          },
          {
            label: "CON",
            value: "25",
          },
          {
            label: "POW",
            value: "15（初期値: 55）",
          },
          {
            label: "DEX",
            value: "70",
          },
          {
            label: "APP",
            value: "70",
          },
          {
            label: "SIZ",
            value: "40",
          },
          {
            label: "INT",
            value: "20（初期値: 60）",
          },
          {
            label: "EDU",
            value: "30",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "6",
          },
          {
            label: "マジック・ポイント",
            value: "11",
          },
          {
            label: "正気度",
            value: "47",
          },
          {
            label: "幸運",
            value: "40",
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
  ruka: {
    name: "鈴花 瑠香",
    kana: "スズハナ ルカ",
    portrait: {
      src: "/images/palate-of-the-crawling/ruka.webp",
      face: { x: 50, y: 11, width: 30 },
    },
    skills: [
      {
        name: "医学",
        value: 31,
      },
      {
        name: "運転（車椅子）",
        value: 60,
      },
      {
        name: "応急手当",
        value: 75,
      },
      {
        name: "科学（生物学）",
        value: 55,
      },
      {
        name: "科学（薬学）",
        value: 85,
      },
      {
        name: "科学（植物学）",
        value: 60,
      },
      {
        name: "科学（化学）",
        value: 61,
      },
      {
        name: "聞き耳",
        value: 45,
      },
      {
        name: "近接戦闘（格闘）",
        value: 50,
      },
      {
        name: "クトゥルフ神話",
        value: 16,
      },
      {
        name: "信用",
        value: 5,
      },
      {
        name: "図書館",
        value: 50,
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
            value: "80",
          },
          {
            label: "POW",
            value: "65",
          },
          {
            label: "DEX",
            value: "35",
          },
          {
            label: "APP",
            value: "50",
          },
          {
            label: "SIZ",
            value: "65",
          },
          {
            label: "INT",
            value: "60",
          },
          {
            label: "EDU",
            value: "83",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "14",
          },
          {
            label: "マジック・ポイント",
            value: "13",
          },
          {
            label: "正気度",
            value: "64",
          },
          {
            label: "幸運",
            value: "23",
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
      src: "/images/palate-of-the-crawling/kagetsu.webp",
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
  ygolonac: {
    name: "イゴーロナクの化身",
    kana: "古尾 路凪だったもの",
    skills: [
      {
        name: "近接戦闘",
        value: 100,
        note: "ダメージ 2D6+DB",
      },
      {
        name: "噛みつく",
        value: 80,
        note: "ダメージ 1D4+2 に加えて 5 ポイントの INT と POW",
      },
      {
        name: "回避",
        value: 40,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "60",
          },
          {
            label: "CON",
            value: "50",
          },
          {
            label: "DEX",
            value: "70",
          },
          {
            label: "SIZ",
            value: "80",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "13",
          },
          {
            label: "マジック・ポイント",
            value: "11",
          },
          {
            label: "ダメージ・ボーナス",
            value: "+1D4",
          },
          {
            label: "攻撃回数",
            value: "1",
          },
        ],
      },
    ],
  },
} satisfies Record<string, ScenarioNpc>;
