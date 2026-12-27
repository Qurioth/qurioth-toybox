import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  href: string;
  /** サムネイルを出す動画の YouTube の動画ID */
  thumbnailId: string;
  title?: string;
  /** 題名の下に出す補足 */
  children: ReactNode;
};

/** YouTube の動画や再生リストへのリンク。サムネイルと題名を出す */
const VideoLink = ({ href, thumbnailId, title, children }: Props) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group block rounded-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
  >
    <div className="aspect-video overflow-hidden rounded-lg bg-zinc-200 dark:bg-slate-800">
      {/* hqdefault(4:3)は上下に黒い帯があるが、16:9 の枠に object-cover で収めると帯が切れる */}
      {/* biome-ignore lint/performance/noImgElement: YouTube が配信する画像を、そのままの大きさで出す */}
      <img
        src={`https://i.ytimg.com/vi/${thumbnailId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
      />
    </div>
    <h3 className="mt-2.5 flex items-start justify-between gap-2 font-bold text-gray-950 dark:text-white">
      {title}
      <ExternalLink
        aria-label="YouTube で開く"
        className="mt-1 size-4 shrink-0 text-gray-400"
      />
    </h3>
    <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-300">
      {children}
    </p>
  </a>
);

export default VideoLink;
