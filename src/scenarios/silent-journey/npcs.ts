import type { ScenarioNpc } from "@/types/scenario-npc";

/** Silent Journey の NPC・神話生物。NPC カードと CCFOLIA のコマはこのデータから作る */
export const npcs = {
  galley: {
    name: "Galley Bruit",
    kana: "ギャリー・ブライト",
    portrait: {
      src: "/images/silent-journey/galley.webp",
      face: { x: 49, y: 10, width: 32 },
    },
  },
  elle: {
    name: "Elle Hamilton Kneler",
    kana: "エル・ハミルトン・ネラー",
    portrait: {
      src: "/images/silent-journey/elle.webp",
      face: { x: 47, y: 12, width: 30 },
    },
    skills: [
      {
        name: "応急手当",
        value: 50,
      },
      {
        name: "オカルト",
        value: 70,
      },
      {
        name: "聞き耳",
        value: 95,
      },
      {
        name: "クトゥルフ神話",
        value: 41,
      },
      {
        name: "経理",
        value: 70,
      },
      {
        name: "射撃（拳銃）",
        value: 50,
      },
      {
        name: "射撃（ライフル・ショットガン）",
        value: 75,
      },
      {
        name: "心理学",
        value: 60,
      },
      {
        name: "信用",
        value: 60,
      },
      {
        name: "ほかの言語（点字）",
        value: 71,
      },
      {
        name: "歴史",
        value: 60,
      },
      {
        name: "夢の知識",
        value: 21,
      },
      {
        name: "夢見",
        value: 95,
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
            value: "40",
          },
          {
            label: "POW",
            value: "85",
          },
          {
            label: "DEX",
            value: "35",
          },
          {
            label: "APP",
            value: "75",
          },
          {
            label: "SIZ",
            value: "50",
          },
          {
            label: "INT",
            value: "60",
          },
          {
            label: "EDU",
            value: "90",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "10",
          },
          {
            label: "マジック・ポイント",
            value: "17",
          },
          {
            label: "移動率",
            value: "7",
          },
        ],
      },
    ],
  },
  stefano: {
    name: "Stefano Giorgio Henson",
    kana: "ステファノ・ジョルジョ・ヘンソン",
    portrait: {
      src: "/images/silent-journey/stefano.webp",
      face: { x: 49, y: 8, width: 28 },
    },
    skills: [
      {
        name: "威圧",
        value: 60,
      },
      {
        name: "運転（自動車）",
        value: 60,
      },
      {
        name: "隠密",
        value: 47,
      },
      {
        name: "機械修理",
        value: 60,
      },
      {
        name: "聞き耳",
        value: 50,
      },
      {
        name: "近接戦闘（格闘）",
        value: 65,
      },
      {
        name: "クトゥルフ神話",
        value: 18,
      },
      {
        name: "射撃（拳銃）",
        value: 60,
      },
      {
        name: "信用",
        value: 26,
      },
      {
        name: "操縦（列車）",
        value: 60,
      },
      {
        name: "ほかの言語（英語）",
        value: 35,
      },
      {
        name: "魅惑",
        value: 30,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "65",
          },
          {
            label: "CON",
            value: "80",
          },
          {
            label: "POW",
            value: "50",
          },
          {
            label: "DEX",
            value: "50",
          },
          {
            label: "APP",
            value: "40",
          },
          {
            label: "SIZ",
            value: "65",
          },
          {
            label: "INT",
            value: "65",
          },
          {
            label: "EDU",
            value: "69",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "14",
          },
          {
            label: "マジック・ポイント",
            value: "10",
          },
          {
            label: "移動率",
            value: "8",
          },
        ],
      },
    ],
  },
  shantak: {
    name: "シャンタク鳥",
    skills: [
      {
        name: "噛みつき",
        value: 55,
        note: "ダメージ: 1D6+4D6",
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "170",
          },
          {
            label: "CON",
            value: "65",
          },
          {
            label: "POW",
            value: "50",
          },
          {
            label: "DEX",
            value: "50",
          },
          {
            label: "SIZ",
            value: "250",
          },
          {
            label: "INT",
            value: "15",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "31",
          },
          {
            label: "ダメージ・ボーナス",
            value: "+4D6",
          },
          {
            label: "装甲",
            value: "9ポイントの皮膚",
          },
          {
            label: "MOV",
            value: "18",
          },
        ],
      },
    ],
  },
} satisfies Record<string, ScenarioNpc>;
