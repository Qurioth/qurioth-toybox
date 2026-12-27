"use client";

import { ArrowRight, BookOpenText, Clock3, UsersRound } from "lucide-react";
import { useState } from "react";
import ScenarioCoverArt from "@/components/home/ScenarioCoverArt";
import { formatRange, type ScenarioListItem } from "@/utils/scenario-filter";

/** 一覧に並ぶシナリオ1件のカード。全体が詳細ページへのリンク */
const ScenarioCard = ({ scenario }: { scenario: ScenarioListItem }) => {
  const [active, setActive] = useState(false);

  return (
    <a
      href={`/trpg/scenario/${scenario.id}`}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      className="group flex h-full overflow-hidden rounded-l-md rounded-r-xl border border-zinc-200 bg-white text-zinc-900 shadow-sm transition hover:border-blue-400/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:border-slate-700/80 dark:bg-slate-900/40 dark:text-slate-100"
    >
      <div className="relative w-24 shrink-0 sm:w-36">
        <ScenarioCoverArt id={scenario.id} active={active} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h2 className="text-balance font-mincho text-xl font-semibold leading-snug text-zinc-950 [word-break:auto-phrase] dark:text-white sm:text-2xl">
            {scenario.title}
          </h2>
          <ArrowRight
            className="mt-1.5 size-5 shrink-0 text-zinc-400 transition group-hover:translate-x-1 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-300"
            aria-hidden="true"
          />
        </div>
        <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-zinc-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <BookOpenText className="size-4" aria-hidden="true" />
            {scenario.system}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <UsersRound className="size-4" aria-hidden="true" />
            {scenario.players.min}～{scenario.players.max}人
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="size-4" aria-hidden="true" />
            {formatRange(
              scenario.playTimeHours.min,
              scenario.playTimeHours.max,
            )}
            時間程度
          </span>
        </div>
        <p className="text-sm leading-7 text-zinc-700 dark:text-slate-200">
          {scenario.summary}
        </p>
      </div>
    </a>
  );
};

export default ScenarioCard;
