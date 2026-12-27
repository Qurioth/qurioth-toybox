import { DICELOG_RESULT } from "@/constants/dicelog";
import { cn } from "@/utils/class-utils";
import type { RollCounts } from "@/utils/grep-utils";

/** 成績に出す順。クリティカルとファンブルは、1回でもあれば色で目立たせる */
const COUNT_COLUMNS = [
  {
    level: DICELOG_RESULT.CRITICAL,
    shortLabel: "クリ",
    className: "text-amber-700 dark:text-amber-300",
  },
  { level: DICELOG_RESULT.SUCCESS, shortLabel: "成功", className: "" },
  { level: DICELOG_RESULT.FAILED, shortLabel: "失敗", className: "" },
  {
    level: DICELOG_RESULT.FUMBLE,
    shortLabel: "ファン",
    className: "text-rose-700 dark:text-rose-400",
  },
];

const COUNT_CELL = "w-9 shrink-0 text-center";

type Props = {
  names: string[];
  /** 判定のあったキャラクターだけが、一覧に出す順で入る */
  counts: Map<string, RollCounts>;
  selectedName: string;
  onSelect: (name: string) => void;
};

/**
 * キャラクターを選ぶ一覧。判定をした人を先に、回数を添えて並べる。
 * NPC まで含めると人数が多くなるので、1人1行にして、高さを決めて一覧の中でスクロールさせる。
 */
const CharacterPicker = ({ names, counts, selectedName, onSelect }: Props) => {
  const rollers = Array.from(counts.keys());
  const others = names.filter((name) => !counts.has(name));

  const renderRow = (name: string) => {
    const count = counts.get(name);

    return (
      <button
        key={name}
        type="button"
        title={name}
        aria-pressed={name === selectedName}
        onClick={() => onSelect(name)}
        className={cn(
          "flex w-full items-center rounded-lg py-2 pl-3 pr-1 text-left text-sm text-zinc-900 transition-colors hover:bg-emerald-600/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500 dark:text-white",
          name === selectedName &&
            "bg-emerald-600/15 font-bold shadow-[inset_3px_0_0] shadow-emerald-600 dark:bg-emerald-400/15 dark:shadow-emerald-400",
        )}
      >
        <span className="min-w-0 flex-1 truncate">{name}</span>
        {count &&
          COUNT_COLUMNS.map(({ level, className }) => (
            <span
              key={level}
              className={cn(
                COUNT_CELL,
                "font-bold tabular-nums",
                count[level] ? className : "text-zinc-300 dark:text-slate-600",
              )}
            >
              <span className="sr-only"> {level} </span>
              {count[level] ?? 0}
            </span>
          ))}
      </button>
    );
  };

  return (
    <div className="max-h-72 overflow-y-auto rounded-xl border border-zinc-200 bg-white px-1.5 pb-1.5 scrollbar-thin dark:border-slate-700 dark:bg-slate-950 lg:h-[40rem] lg:max-h-none">
      {rollers.length > 0 && (
        <>
          <div
            aria-hidden="true"
            className="sticky top-0 z-10 flex bg-white py-2 pl-3 pr-1 text-xs text-zinc-500 dark:bg-slate-950 dark:text-zinc-400"
          >
            <span className="flex-1">キャラクター</span>
            {COUNT_COLUMNS.map(({ level, shortLabel }) => (
              <span key={level} className={COUNT_CELL}>
                {shortLabel}
              </span>
            ))}
          </div>
          {rollers.map(renderRow)}
        </>
      )}
      {others.length > 0 && (
        <>
          <p className="px-3 pb-1 pt-3 text-xs text-zinc-500 dark:text-zinc-400">
            判定なし
          </p>
          {others.map(renderRow)}
        </>
      )}
    </div>
  );
};

export default CharacterPicker;
