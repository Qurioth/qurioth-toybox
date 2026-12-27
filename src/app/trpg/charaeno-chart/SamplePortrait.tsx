import type { Investigator } from "@/types/Charaeno7th";
import { toDisplayName } from "@/utils/charaeno-utils";
import { cn } from "@/utils/class-utils";

/** 立ち絵のタイルの枠。中に SamplePortrait を入れるボタンやリンクに付ける */
export const SAMPLE_TILE_CLASS =
  "group relative isolate block aspect-square overflow-hidden rounded-lg bg-gradient-to-b from-indigo-200 to-slate-300 text-left text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 dark:from-[#2c3170] dark:to-slate-900 dark:focus-visible:ring-offset-slate-900";

type Props = {
  investigator: Investigator;
  /** 選ばれていない人の立ち絵を控えめにする */
  dimmed?: boolean;
};

/** サンプルの立ち絵に、名前と職業を重ねる */
const SamplePortrait = ({ investigator, dimmed = false }: Props) => (
  <>
    {/* biome-ignore lint/performance/noImgElement: Charaeno に置かれた立ち絵を、カードと同じくそのまま読む */}
    <img
      src={investigator.portraitURL}
      alt=""
      className={cn(
        "absolute inset-0 -z-10 size-full object-cover object-top transition duration-300 motion-safe:group-hover:scale-105",
        dimmed && "opacity-75 group-hover:opacity-100",
      )}
    />
    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-2 pb-1.5 pt-8">
      <span className="block truncate text-sm font-bold">
        {investigator.name}
      </span>
      <span className="block truncate text-xs text-white/80">
        {toDisplayName(investigator.occupation)}
      </span>
    </span>
  </>
);

export default SamplePortrait;
