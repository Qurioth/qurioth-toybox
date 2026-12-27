"use client";

import { BookOpenText, Clock3, UsersRound } from "lucide-react";
import { useState } from "react";
import ScenarioCoverArt from "@/components/home/ScenarioCoverArt";
import { getCoverPattern } from "@/components/home/scenario-cover-patterns";
import type { ScenarioInfo } from "@/data/scenario/scenario-list";
import { formatRange } from "@/utils/scenario-filter";

/** 詳細ページの冒頭。一覧やトップの表紙と同じ模様の上に、題名と登録情報を出す */
const ScenarioHero = ({
  id,
  scenario,
}: {
  id: string;
  scenario: ScenarioInfo;
}) => {
  const [active, setActive] = useState(false);
  const { colorBack } = getCoverPattern(id);

  return (
    <header
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      className="relative isolate flex min-h-64 w-full flex-col justify-end overflow-hidden rounded-l-md rounded-r-xl p-5 text-white sm:min-h-80 sm:p-8"
    >
      <div className="absolute inset-0 -z-20">
        <ScenarioCoverArt id={id} active={active} />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(transparent 25%, ${colorBack}e6 85%)`,
        }}
      />
      <h1 className="text-balance font-mincho text-3xl font-semibold leading-snug [word-break:auto-phrase] sm:text-5xl sm:leading-tight">
        {scenario.title}
      </h1>
      <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm sm:text-base">
        <div className="inline-flex items-center gap-1.5">
          <dt>
            <BookOpenText className="size-4" aria-label="システム" />
          </dt>
          <dd>{scenario.system}</dd>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <dt>
            <UsersRound className="size-4" aria-label="人数" />
          </dt>
          <dd>{formatRange(scenario.players.min, scenario.players.max)}人</dd>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <dt>
            <Clock3 className="size-4" aria-label="プレイ時間" />
          </dt>
          <dd>
            {formatRange(
              scenario.playTimeHours.min,
              scenario.playTimeHours.max,
            )}
            時間程度
          </dd>
        </div>
      </dl>
    </header>
  );
};

export default ScenarioHero;
