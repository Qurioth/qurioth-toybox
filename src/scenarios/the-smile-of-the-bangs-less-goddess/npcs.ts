import type { ScenarioNpc } from "@/types/scenario-npc";

/** 前髪なき女神の微笑み の NPC・神話生物。NPC カードと CCFOLIA のコマはこのデータから作る */
export const npcs = {
  kokichi: {
    name: "渡舟 好吉",
    kana: "ワタシブネ コウキチ",
    portrait: {
      src: "/images/the-smile-of-the-bangs-less-goddess/kokichi.webp",
      face: { x: 48, y: 12, width: 30 },
    },
    skills: [
      {
        name: "言いくるめ",
        value: 45,
      },
      {
        name: "オカルト",
        value: 75,
      },
      {
        name: "隠密",
        value: 40,
      },
      {
        name: "回避",
        value: 50,
      },
      {
        name: "聞き耳",
        value: 60,
      },
      {
        name: "クトゥルフ神話",
        value: 36,
      },
      {
        name: "芸術／製作（演劇）",
        value: 15,
      },
      {
        name: "信用",
        value: 38,
      },
      {
        name: "心理学",
        value: 60,
      },
      {
        name: "人類学",
        value: 31,
      },
      {
        name: "説得",
        value: 60,
      },
      {
        name: "ほかの言語（英語）",
        value: 61,
      },
      {
        name: "目星",
        value: 45,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "30",
          },
          {
            label: "CON",
            value: "65",
          },
          {
            label: "POW",
            value: "70",
          },
          {
            label: "DEX",
            value: "70",
          },
          {
            label: "APP",
            value: "25",
          },
          {
            label: "SIZ",
            value: "55",
          },
          {
            label: "INT",
            value: "45",
          },
          {
            label: "EDU",
            value: "99",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "12",
          },
          {
            label: "マジック・ポイント",
            value: "14",
          },
          {
            label: "正気度",
            value: "0",
          },
          {
            label: "幸運",
            value: "0",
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
            value: "6",
          },
        ],
      },
    ],
  },
  sacrifice: {
    name: "贄の女",
    portrait: {
      src: "/images/the-smile-of-the-bangs-less-goddess/sacrifice.webp",
      face: { x: 49, y: 10, width: 30 },
    },
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "25",
          },
          {
            label: "CON",
            value: "30",
          },
          {
            label: "POW",
            value: "40",
          },
          {
            label: "DEX",
            value: "35",
          },
          {
            label: "APP",
            value: "15",
          },
          {
            label: "SIZ",
            value: "45",
          },
          {
            label: "INT",
            value: "15",
          },
          {
            label: "EDU",
            value: "55",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "7",
          },
          {
            label: "マジック・ポイント",
            value: "8",
          },
          {
            label: "正気度",
            value: "0",
          },
          {
            label: "幸運",
            value: "20",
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
            value: "7",
          },
        ],
      },
    ],
  },
  deepOne: {
    name: "深きもの",
    skills: [
      {
        name: "近接戦闘",
        value: 45,
        note: "ダメージ 1D6+DB",
      },
      {
        name: "近接戦闘（槍）",
        value: 35,
        note: "ダメージ 1D8+DB",
      },
      {
        name: "回避",
        value: 25,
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
            value: "50",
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
            value: "10",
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
            label: "移動",
            value: "8／泳ぐ 10",
          },
          {
            label: "装甲",
            value: "1",
          },
        ],
      },
    ],
  },
  miGo: {
    name: "ミ＝ゴ",
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "55",
          },
          {
            label: "CON",
            value: "55",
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
            label: "SIZ",
            value: "55",
          },
          {
            label: "INT",
            value: "65",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "11",
          },
          {
            label: "マジック・ポイント",
            value: "13",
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
            label: "移動",
            value: "7／飛行 13",
          },
          {
            label: "攻撃回数",
            value: "2（かぎ爪）または 1（捕まえるまたは武器）",
          },
          {
            label: "装甲",
            value:
              "なし。ただし身体が地球上のものではないため、貫通する武器（弾丸など）はダメージ・ロールの最小値しか与えられない。",
          },
        ],
      },
    ],
    skills: [
      {
        name: "近接戦闘",
        value: 45,
        note: "ダメージ 1D6+DB",
      },
      {
        name: "回避",
        value: 35,
      },
    ],
  },
  ghoul: {
    name: "食屍鬼",
    skills: [
      {
        name: "隠密",
        value: 70,
      },
      {
        name: "聞き耳",
        value: 70,
      },
      {
        name: "跳躍",
        value: 75,
      },
      {
        name: "登攀",
        value: 85,
      },
      {
        name: "目星",
        value: 50,
      },
      {
        name: "近接戦闘",
        value: 40,
        note: "ダメージ 1D6+DB",
      },
      {
        name: "噛みつきと押さえ込み（マヌーバ）",
        value: 40,
        note: "ダメージ 1D4（毎ラウンド）",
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
            value: "80",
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
            value: "65",
          },
          {
            label: "SIZ",
            value: "65",
          },
          {
            label: "INT",
            value: "65",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "13",
          },
          {
            label: "マジック・ポイント",
            value: "13",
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
            label: "移動",
            value: "8",
          },
          {
            label: "攻撃回数",
            value: "3（噛みつき、かぎ爪、キック）",
          },
          {
            label: "装甲",
            value: "なし。ただし火器は 2 分の 1 のダメージしか与えない。",
          },
        ],
      },
    ],
  },
  desh: {
    name: "小型のデシュ",
    skills: [
      {
        name: "近接戦闘",
        value: 35,
        note: "ダメージ 1D2-1（最低 1）",
      },
      {
        name: "取りつく（マヌーバ）",
        value: 35,
        note: "対象は 〈DEX〉 に失敗した場合、転倒し 1D4 ダメージ。取りつかれた者は 〈DEX〉 または、〈STR〉 に成功した場合、振りほどける",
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
            value: "40",
          },
          {
            label: "CON",
            value: "25",
          },
          {
            label: "POW",
            value: "15",
          },
          {
            label: "DEX",
            value: "55",
          },
          {
            label: "SIZ",
            value: "25",
          },
          {
            label: "INT",
            value: "10",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "5",
          },
          {
            label: "マジック・ポイント",
            value: "3",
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
            label: "移動",
            value: "12",
          },
          {
            label: "攻撃回数",
            value: "1D4（つるの触手、噛みつき、取りつく）",
          },
          {
            label: "装甲",
            value:
              "なし。ダメージが 0 になると異次元の仮装が解け、その場で分解する。",
          },
        ],
      },
    ],
  },
  mordiggian: {
    name: "モルディギアン ― 納骨堂の神 ―",
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "175",
          },
          {
            label: "CON",
            value: "380",
          },
          {
            label: "DEX",
            value: "100",
          },
          {
            label: "SIZ",
            value: "200",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "58",
          },
          {
            label: "ダメージ・ボーナス",
            value: "+4D6",
          },
          {
            label: "ビルド",
            value: "5",
          },
          {
            label: "移動",
            value: "16",
          },
          {
            label: "攻撃回数",
            value: "4（打ちつける、殴打する）または 1（巻き込む）",
          },
        ],
      },
    ],
    skills: [
      {
        name: "近接戦闘",
        value: 80,
        note: "ダメージ 3D6",
      },
      {
        name: "巻き込む",
        value: 70,
        note: "ダメージ 死",
      },
    ],
  },
  zombie: {
    name: "ゾンビ",
    skills: [
      {
        name: "近接戦闘",
        value: 30,
        note: "ダメージ 1D3+DB",
      },
      {
        name: "聞き耳",
        value: 80,
      },
      {
        name: "生者を見つける",
        value: 60,
      },
    ],
    stats: [
      {
        abilities: [
          {
            label: "STR",
            value: "80",
          },
          {
            label: "CON",
            value: "80",
          },
          {
            label: "POW",
            value: "5",
          },
          {
            label: "DEX",
            value: "35",
          },
          {
            label: "SIZ",
            value: "65",
          },
          {
            label: "INT",
            value: "20",
          },
        ],
        derived: [
          {
            label: "耐久力",
            value: "14",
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
            label: "移動",
            value: "6",
          },
          {
            label: "攻撃回数",
            value: "1（引き裂く、噛みつき）",
          },
          {
            label: "装甲",
            value:
              "なし。ただし頭部を狙った攻撃（ペナルティ・ダイスを 1 つ受け取る）以外ではダメージを与えられない。重傷を与えると四肢のどれかを失う。",
          },
        ],
      },
    ],
  },
} satisfies Record<string, ScenarioNpc>;
