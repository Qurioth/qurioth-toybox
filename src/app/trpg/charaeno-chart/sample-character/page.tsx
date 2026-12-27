"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import CharacterCard from "@/components/CharacterCard";
import PillLink from "@/components/PillLink";
import Template from "@/components/Template";
import ToolIntro from "@/components/ToolIntro";
import { RadarMotif } from "@/components/ToolMotifs";
import { toCardDataFrom7th } from "@/utils/character-card-utils";
import { cn } from "@/utils/class-utils";
import SamplePortrait, { SAMPLE_TILE_CLASS } from "../SamplePortrait";
import { SAMPLES } from "../samples";

/** 立ち絵のタイルと、選んだ人のカード。`?id=` があれば、その人を選んだ状態で開く */
const SampleViewer = () => {
  const initialId = useSearchParams().get("id");
  const [selected, setSelected] = useState(
    () => SAMPLES.find(({ id }) => id === initialId) ?? SAMPLES[0],
  );

  return (
    // 広い画面では、立ち絵のタイルをカードと同じ高さ(452px)に揃えて横に並べる
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_858px]">
      <div className="grid grid-cols-3 gap-2 self-start sm:grid-cols-6 sm:gap-3 xl:h-[452px] xl:grid-cols-2 xl:grid-rows-3">
        {SAMPLES.map((sample) => {
          const isSelected = sample.id === selected.id;

          return (
            <button
              key={sample.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelected(sample)}
              className={cn(
                SAMPLE_TILE_CLASS,
                "xl:aspect-auto",
                isSelected && "ring-2 ring-pink-400",
              )}
            >
              <SamplePortrait
                investigator={sample.investigator}
                dimmed={!isSelected}
              />
            </button>
          );
        })}
      </div>
      <div className="mx-auto w-full max-w-[858px]">
        {/* key で作り直し、選び直したら裏返したカードも表に戻す */}
        <CharacterCard
          key={selected.id}
          data={toCardDataFrom7th(selected.investigator)}
        />
      </div>
    </div>
  );
};

export default function SampleCharacterPage() {
  return (
    <Template>
      <div className="w-full max-w-7xl">
        <ToolIntro
          title="Sample Characters"
          description="立ち絵を選ぶと、そのキャラクターのカードが出ます。Charaeno のシートを読み込んだときの見え方です。"
          className="bg-[#1e2150]"
          motif={<RadarMotif />}
        />
        {/* useSearchParams を使う部分は、静的に書き出すために Suspense で囲む必要がある */}
        <Suspense fallback={<div className="min-h-[452px]" />}>
          <SampleViewer />
        </Suspense>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:justify-end">
          <p className="hidden text-sm text-zinc-600 dark:text-zinc-300 md:block">
            カードを押すと裏返ります。裏面では、← で技能、→
            で設定がゆっくり流れます(↑ で先頭へ)。
          </p>
          <PillLink href="/trpg/charaeno-chart">
            自分のキャラクターで作る
          </PillLink>
        </div>
      </div>
    </Template>
  );
}
