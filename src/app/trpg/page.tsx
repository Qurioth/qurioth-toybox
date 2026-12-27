import { ArrowRight, ChartNoAxesCombined, Search, Table2 } from "lucide-react";
import Link from "next/link";
import EntranceSection from "@/components/entrance/EntranceSection";
import VideoLink from "@/components/entrance/VideoLink";
import ScenarioCover from "@/components/home/ScenarioCover";
import Template from "@/components/Template";
import scenarios from "@/data/scenario/scenario-list";
import { replayVideos } from "@/data/youtube/trpg/youtube-id";
import HistoryBand from "./HistoryBand";

const SCENARIO_COUNT = 6;
const REPLAY_COUNT = 3;

const scenarioEntries = Object.entries(scenarios);

// キーワード付きは限定公開なので出さない。再生リストはIDから画像を引けないため、サムネイルの指定があるものだけ出す
const latestReplays = replayVideos
  .flatMap(({ passwords, ...replay }) => {
    const thumbnailId = replay.videoId ?? replay.thumbnailVideoId;
    if (passwords || !thumbnailId) return [];
    const href = replay.videoId
      ? `https://www.youtube.com/watch?v=${replay.videoId}`
      : `https://www.youtube.com/playlist?list=${replay.playlistId}`;
    return [{ ...replay, thumbnailId, href }];
  })
  .slice(0, REPLAY_COUNT);

const toolCards = [
  {
    title: "CCFOLIA Log Grep",
    href: "/trpg/ccfolia-grep",
    description: "CCFOLIA のダイスログから、キャラクターごとの成功と失敗を集計",
    meta: "すべてのシステム",
    icon: Search,
  },
  {
    title: "CoC Character Chart Card",
    href: "/trpg/charaeno-chart",
    description:
      "Charaeno・いあきゃらのキャラクターのステータスをレーダーチャートで表示",
    meta: "クトゥルフ神話TRPG",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Connection Table",
    href: "/trpg/connection-table",
    description: "キャラクターどうしのつながりを表で管理",
    meta: "ふしぎもののけRPG ゆうやけこやけ",
    icon: Table2,
  },
];

export default function TrpgPage() {
  return (
    <Template>
      <div className="flex w-full max-w-6xl flex-col gap-12">
        <EntranceSection
          id="trpg-scenario"
          title="Scenario"
          more={{
            href: "/trpg/scenario",
            label: `${scenarioEntries.length}本すべて見る`,
          }}
        >
          {/* 狭い画面では横に送る。端が画面の外へ続いて見えるよう、余白の分だけ広げる */}
          <ul className="scrollbar-subtle -mx-8 flex snap-x scroll-px-8 gap-3 overflow-x-auto px-8 pb-2 lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
            {scenarioEntries
              .slice(0, SCENARIO_COUNT)
              .map(([id, { title, system }]) => (
                <li key={id} className="w-40 shrink-0 snap-start lg:w-auto">
                  <ScenarioCover
                    id={id}
                    title={title}
                    system={system}
                    compact
                  />
                </li>
              ))}
          </ul>
        </EntranceSection>

        <EntranceSection
          id="trpg-replay"
          title="Replay"
          more={{
            href: "/trpg/replay",
            label: `${replayVideos.length}件すべて見る`,
          }}
        >
          <ul className="grid gap-4 sm:grid-cols-3">
            {latestReplays.map(
              ({
                href,
                thumbnailId,
                scenarioName,
                trpgSystemName,
                playedAt,
              }) => (
                <li key={href}>
                  <VideoLink
                    href={href}
                    thumbnailId={thumbnailId}
                    title={scenarioName}
                  >
                    {trpgSystemName}・
                    <span className="whitespace-nowrap">{playedAt}</span>
                  </VideoLink>
                </li>
              ),
            )}
          </ul>
        </EntranceSection>

        <HistoryBand />

        <EntranceSection id="trpg-tools" title="Tools">
          <ul className="divide-y divide-zinc-300 border-y border-zinc-300 dark:divide-slate-700 dark:border-slate-700">
            {toolCards.map(({ title, href, description, meta, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center gap-4 py-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <h3 className="font-extrabold text-gray-950 dark:text-white">
                        {title}
                      </h3>
                      <span className="text-xs text-sky-700 dark:text-sky-300">
                        {meta}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-300">
                      {description}
                    </p>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-gray-400 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </EntranceSection>
      </div>
    </Template>
  );
}
