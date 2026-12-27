import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import { escapeMarkdownText } from "@/utils/markdown-utils";

/**
 * 専用ページをまだ作っていないシナリオの本文を読む(src/data/scenario/README.md 1 章)。
 * 登録済みのシナリオはすべて移行済みで今は使う行がないが、新しく書き始めるときに使うため残す
 */
export const readScenarioMarkdown = (fileName: string) => {
  const markdown = fs.readFileSync(
    path.join(process.cwd(), "src", "data", "scenario", "markdown", fileName),
    "utf8",
  );

  return escapeMarkdownText(markdown);
};

/** 専用ページの部品に渡す登録情報 */
export type ScenarioInfo = {
  title: string;
  system: string;
  players: {
    min: number;
    max: number;
  };
  playTimeHours: {
    min: number;
    max: number;
  };
};

export type ScenarioPageComponent = ComponentType<{ scenario: ScenarioInfo }>;

export type Scenario = ScenarioInfo & {
  titleKana: string;
  summary: string;
  /** 未移行のシナリオの本文。専用ページへ移行したら削除する */
  markdown?: string;
  /** 専用ページ(src/scenarios/<slug>)。あれば詳細画面はこれを表示する */
  page?: () => Promise<{ default: ScenarioPageComponent }>;
};

const list: {
  [key: string]: Scenario;
} = {
  GodIsInTheTv: {
    system: "クトゥルフ神話TRPG 7版",
    title: "God is in the TV",
    titleKana: "ごっどいずいんざてぃーびー",
    players: {
      min: 3,
      max: 5,
    },
    playTimeHours: {
      min: 5,
      max: 6,
    },
    summary:
      "1月の現代の日本。探索者たちは路上で倒れていた占い師の喜瀬 明日菜を介抱することから始まる。",
    page: () => import("@/scenarios/god-is-in-the-tv"),
  },
  ThePrisonerInTheGlassCageDreamsInTheSeaOfStars: {
    system: "クトゥルフ神話TRPG 7版",
    title: "硝子檻の虜囚は星海にて夢を見る",
    titleKana: "がらすかんのりょしゅうはせいかいにてゆめをみる",
    players: {
      min: 4,
      max: 5,
    },
    playTimeHours: {
      min: 7,
      max: 7,
    },
    summary:
      "現代日本。バーチャルYouTuber 天戌 ノアの配信を見ていると、彼女が探索者たちの名前を呼ぶ。",
    page: () =>
      import(
        "@/scenarios/the-prisoner-in-the-glass-cage-dreams-in-the-sea-of-stars"
      ),
  },
  BubbleOnWetHands: {
    system: "クトゥルフ神話TRPG 7版",
    title: "濡れた手の泡沫",
    titleKana: "ぬれたてのほうまつ",
    players: {
      min: 3,
      max: 5,
    },
    playTimeHours: {
      min: 5,
      max: 6,
    },
    summary:
      "現代日本。知人の沖嶋 深月の依頼で一人の男性を捜し、海沿いの町へ赴く。",
    page: () => import("@/scenarios/bubble-on-wet-hands"),
  },
  SilentJourney: {
    system: "クトゥルフ神話TRPG 7版",
    title: "Silent Journey",
    titleKana: "さいれんとじゃーにー",
    players: {
      min: 3,
      max: 4,
    },
    playTimeHours: {
      min: 3,
      max: 4,
    },
    summary:
      "駅がある時代、世界であれば、いつ、どこでも。駅で一人の男性とぶつかることから始まる。",
    page: () => import("@/scenarios/silent-journey"),
  },
  AgnusDeiQuiTollisPeccataMundi: {
    system: "クトゥルフ神話TRPG 7版",
    title: "Agnus Dei, qui tollis peccata mundi",
    titleKana: "あにゅすでいくいとりすぺっかーたむんでぃ",
    players: {
      min: 3,
      max: 5,
    },
    playTimeHours: {
      min: 6,
      max: 6,
    },
    summary: "現代日本。とある教会と併設する孤児院で事件は展開する。",
    page: () => import("@/scenarios/agnus-dei-qui-tollis-peccata-mundi"),
  },
  DasDornroschenDesWahnsinnigenKonigs: {
    system: "クトゥルフ神話TRPG 7版",
    title: "狂気の王の眠り姫",
    titleKana: "きょうきのおうのねむりひめ",
    players: {
      min: 3,
      max: 4,
    },
    playTimeHours: {
      min: 4,
      max: 4,
    },
    summary: "現代日本。亡くなった芸術家の屋敷を訪れることになる。",
    page: () => import("@/scenarios/das-dornröschen-des-wahnsinnigen-königs"),
  },
  TheSoundOfSteppingOnFog: {
    system: "クトゥルフ神話TRPG 7版",
    title: "霧を踏む音",
    titleKana: "きりをふむおと",
    players: {
      min: 3,
      max: 5,
    },
    playTimeHours: {
      min: 5,
      max: 5,
    },
    summary:
      "現代日本。知人の笹本 霧江の依頼で山間の片田舎を訪れることになる。",
    page: () => import("@/scenarios/the-sound-of-stepping-on-fog"),
  },
  QueenOfTheSea: {
    system: "駆け出しアイドルRPG ビギニングアイドル",
    title: "Queen of the Sea",
    titleKana: "くいーんおぶざしー",
    players: {
      min: 2,
      max: 5,
    },
    playTimeHours: {
      min: 4,
      max: 5,
    },
    summary: "水族館 ビッグ・ブルー で行われるイベントに呼ばれる。",
    page: () => import("@/scenarios/queen-of-the-sea"),
  },
  PalateOfTheCrawling: {
    system: "クトゥルフ神話TRPG 7版",
    title: "蠢く口蓋",
    titleKana: "うごめくこうがい",
    players: {
      min: 3,
      max: 4,
    },
    playTimeHours: {
      min: 2,
      max: 3,
    },
    summary: "現代日本。知人の家を訪れることから始まる。",
    page: () => import("@/scenarios/palate-of-the-crawling"),
  },
  TheSmileOfTheBangsLessGoddess: {
    system: "クトゥルフ神話TRPG 7版",
    title: "前髪なき女神の微笑み",
    titleKana: "まえがみなきめがみのほほえみ",
    players: {
      min: 2,
      max: 4,
    },
    playTimeHours: {
      min: 3,
      max: 4,
    },
    summary:
      "現代日本。帰路の高速道路で渋滞に巻き込まれた探索者たちの前に、一人の男が空から落ちてくる。",
    page: () => import("@/scenarios/the-smile-of-the-bangs-less-goddess"),
  },
  Parasite: {
    system: "クトゥルフ神話TRPG 7版",
    title: "パラサイト",
    titleKana: "ぱらさいと",
    players: {
      min: 2,
      max: 4,
    },
    playTimeHours: {
      min: 3,
      max: 4,
    },
    summary: "現代日本。体調不良の知人から連絡があり、尋ねる。",
    page: () => import("@/scenarios/parasite"),
  },
  ShadowFeather: {
    system: "クトゥルフ神話TRPG 7版",
    title: "影の羽",
    titleKana: "かげのはね",
    players: {
      min: 2,
      max: 3,
    },
    playTimeHours: {
      min: 2,
      max: 3,
    },
    summary: "現代日本。探索者たちはここ数日、悪夢を見続けていた。",
    page: () => import("@/scenarios/shadow-feather"),
  },
  Nocturne: {
    system: "クトゥルフ神話TRPG 7版",
    title: "夜想曲",
    titleKana: "やそうきょく",
    players: {
      min: 3,
      max: 5,
    },
    playTimeHours: {
      min: 5,
      max: 5,
    },
    summary: "現代日本。知人の誘いに乗ってライブに行くことになる。",
    page: () => import("@/scenarios/nocturne"),
  },
};

export default list;
