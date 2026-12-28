import { cn } from "@/utils/class-utils";

type Props = {
  title: string;
  /** 何を入れると何が出るか。1〜2文で書く */
  description: string;
  /** ページ名だけの小さな見出しにする。結果が出たあと、場所を結果に譲りたいときに使う */
  compact?: boolean;
};

/**
 * ツールのページの冒頭に出す、ページ名と短い説明。
 *
 * charaeno-chart と connection-table は、OBS のブラウザソースにカスタム CSS を当てて配信画面に載せている。
 * 見出しが配信に映らないよう、次のどちらでも隠せる形を保つこと。
 * - `.tool-intro { display: none !important; }`
 * - `body > div > main > div > div > div > .flex { display: none !important; }`
 *   (ページのいちばん外側の要素の直下に置き、`flex` を付けておく。connection-table では表も隠れる)
 */
const ToolIntro = ({ title, description, compact = false }: Props) => (
  <div
    className={cn(
      "tool-intro mx-auto flex w-full max-w-7xl flex-col gap-2",
      compact ? "mb-4" : "mb-6",
    )}
  >
    <h1
      className={cn(
        "font-bold text-zinc-950 dark:text-white",
        compact ? "text-xl" : "text-3xl sm:text-4xl",
      )}
    >
      {title}
    </h1>
    {!compact && (
      <p className="text-sm leading-6 text-zinc-600 [word-break:auto-phrase] dark:text-zinc-300 sm:text-base">
        {description}
      </p>
    )}
  </div>
);

export default ToolIntro;
