import type { ReactNode } from "react";
import { cn } from "@/utils/class-utils";

type Props = {
  title: string;
  /** 何を入れると何が出るか。1〜2文で書く */
  description: string;
  /** 帯の地の色(Tailwind のクラス) */
  className: string;
  /** 帯の右に敷く、ツールの中身を表す絵(ToolMotifs.tsx) */
  motif: ReactNode;
};

/**
 * ツールのページの冒頭に出す帯。ページ名と、使い方が分かる短い説明を載せる。
 *
 * charaeno-chart と connection-table は、OBS のブラウザソースにカスタム CSS を当てて配信画面に載せている。
 * 帯が配信に映らないよう、次のどちらでも隠せる形を保つこと。
 * - `.tool-intro { display: none !important; }`
 * - `body > div > main > div > div > div > .flex { display: none !important; }`
 *   (ページのいちばん外側の要素の直下に置き、`flex` を付けておく。connection-table では表も隠れる)
 */
const ToolIntro = ({ title, description, className, motif }: Props) => (
  <div
    className={cn(
      "tool-intro relative isolate mx-auto mb-8 flex min-h-44 w-full max-w-7xl flex-col justify-end overflow-hidden rounded-l-md rounded-r-xl p-5 text-white sm:min-h-52 sm:p-8",
      className,
    )}
  >
    <div
      aria-hidden="true"
      className="absolute inset-y-0 right-0 -z-10 opacity-30 sm:opacity-100 [&>svg]:h-full [&>svg]:w-auto [&>svg]:overflow-visible"
    >
      {motif}
    </div>
    <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
      {title}
    </h1>
    <p className="mt-2 text-sm leading-6 [word-break:auto-phrase] sm:max-w-[min(54%,34rem)] sm:text-base sm:leading-7">
      {description}
    </p>
  </div>
);

export default ToolIntro;
