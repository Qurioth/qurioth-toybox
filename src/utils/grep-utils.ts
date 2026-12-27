import { DICELOG_RESULT } from "@/constants/dicelog";
import type { DiceLog } from "@/types/DiceLog";

/** 成功度ごとの判定の回数。キーは DICELOG_RESULT の値 */
export type RollCounts = Record<string, number>;

/**
 * 判定結果の末尾の表記から成功度を決める。上から順に当てはめる。
 * 6版は「決定的成功/スペシャル」「スペシャル」「致命的失敗」と出る。
 */
const RESULT_PATTERNS: [RegExp, string][] = [
  [/(クリティカル|決定的成功(\/スペシャル)?)$/, DICELOG_RESULT.CRITICAL],
  [/(ファンブル|致命的失敗)$/, DICELOG_RESULT.FUMBLE],
  [/(成功|スペシャル)$/, DICELOG_RESULT.SUCCESS],
  [/失敗$/, DICELOG_RESULT.FAILED],
];

/**
 * ログ1行に含まれる判定の成功度を返す。判定でない発言は空配列。
 * ダイスの結果は "＞" 区切りで出るので、"＞" の無い行は「成功」と書かれていても数えない。
 * 繰り返しロール(x3 など)は1行に複数の結果が入るため、改行と " / " で分けて見る。
 */
const getRollResults = (content: string) =>
  content.split(/\n| \/ /).flatMap((line) => {
    const segments = line.split("＞");
    if (segments.length === 1) {
      return [];
    }

    const last = segments[segments.length - 1].trim();
    const matched = RESULT_PATTERNS.find(([pattern]) => pattern.test(last));
    return matched ? [matched[1]] : [];
  });

/**
 * キャラクターごとに判定の回数を数える。判定のないキャラクターは含めない。
 * 探索者が NPC より先に来やすいよう、判定の多い順に並べて返す(同数ならログに出た順)。
 */
const countRolls = (dicelog: DiceLog[], selectTab = "") => {
  const counts = new Map<string, RollCounts>();

  for (const log of dicelog) {
    if (log.name === "") continue;
    if (selectTab !== "" && log.tab !== selectTab) continue;

    for (const result of getRollResults(log.content)) {
      const current = counts.get(log.name) ?? {};
      current[result] = (current[result] ?? 0) + 1;
      counts.set(log.name, current);
    }
  }

  const total = (count: RollCounts) =>
    Object.values(count).reduce((sum, value) => sum + value, 0);

  return new Map(
    Array.from(counts).sort(([, a], [, b]) => total(b) - total(a)),
  );
};

/** Discord のコードブロックに貼る1行。tab は括弧なしで保持しているのでここで付け直す */
const toOutputLine = (log: DiceLog) =>
  log.tab === ""
    ? `${log.name} ${log.content}`
    : `[${log.tab}] ${log.name} ${log.content}`;

/**
 * 指定キャラクターのログを、選択された成功度で絞り込んで取り出す。
 * 成功度が未選択のときは絞り込まず、そのキャラクターの全行を返す。
 * selectTab が空文字のときはタブで絞り込まない(「すべて」)。
 */
const grepDicelog = (
  dicelog: DiceLog[],
  selectName: string,
  checkLevelList: string[],
  selectTab = "",
) => {
  const matchedLogs = dicelog.filter((log) => {
    if (log.name !== selectName) {
      return false;
    }
    if (selectTab !== "" && log.tab !== selectTab) {
      return false;
    }

    // some() で判定する。level ごとに push すると、1つのログが複数の成功度に
    // 当てはまったときに同じ行が重複して出力されてしまう。
    // 6版の「決定的成功」「致命的失敗」も、回数と同じ成功度として拾う
    const results = getRollResults(log.content);
    return (
      checkLevelList.length === 0 ||
      checkLevelList.some(
        (level) => log.content.includes(level) || results.includes(level),
      )
    );
  });

  return [`**${selectName}**`, "```", ...matchedLogs.map(toOutputLine), "```"];
};

/** ログに登場する名前を重複なくソートして返す */
const grepCharactername = (dicelog: DiceLog[]) => {
  const names = dicelog.map((log) => log.name).filter((name) => name !== "");

  return Array.from(new Set(names)).sort();
};

/** ログに登場するタブ名を重複なくソートして返す */
const grepTabnames = (dicelog: DiceLog[]) => {
  const tabs = dicelog.map((log) => log.tab).filter((tab) => tab !== "");

  return Array.from(new Set(tabs)).sort();
};

export {
  countRolls,
  getRollResults,
  grepDicelog,
  grepCharactername,
  grepTabnames,
};
