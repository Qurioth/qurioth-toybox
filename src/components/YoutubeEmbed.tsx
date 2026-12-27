"use client";

import { ListVideo, Play } from "lucide-react";
import { useState } from "react";

type Props = {
  /** 動画の題名。再生ボタンとプレーヤーの名前に使う */
  title: string;
  videoId?: string;
  playlistId?: string;
  /** サムネイルを出す動画の YouTube の動画ID。無いときは無地になる */
  thumbnailId?: string;
};

// 押したボタンが消えるので、キーボードの操作先をプレーヤーに移す。
// 中に書くと描き直すたびに呼ばれ、入力中の検索欄などから操作先を奪うため、外に置く
const focusOnMount = (iframe: HTMLIFrameElement | null) => iframe?.focus();

/**
 * YouTube の動画・再生リスト。プレーヤーは1つでも重く、一覧に並べると題名やボタンが画像に重なるため、
 * サムネイルだけを出しておき、押されてから読み込む
 */
const YouTubeEmbed = ({ title, videoId, playlistId, thumbnailId }: Props) => {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        ref={focusOnMount}
        className="aspect-video w-full"
        src={
          playlistId
            ? `https://www.youtube.com/embed/videoseries?list=${playlistId}&autoplay=1`
            : `https://www.youtube.com/embed/${videoId}?autoplay=1`
        }
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${title}を再生`}
      className="group relative block aspect-video w-full overflow-hidden bg-slate-800 text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-sky-400"
    >
      {thumbnailId && (
        // hqdefault(4:3)は上下に黒い帯があるが、16:9 の枠に object-cover で収めると帯が切れる
        // biome-ignore lint/performance/noImgElement: YouTube が配信する画像を、そのままの大きさで出す
        <img
          src={`https://i.ytimg.com/vi/${thumbnailId}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
        />
      )}
      <span className="absolute inset-0 m-auto flex size-14 items-center justify-center rounded-full bg-black/60 transition-colors group-hover:bg-sky-600">
        <Play aria-hidden="true" className="ml-1 size-6 fill-current" />
      </span>
      {playlistId && (
        <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-black/75 px-2 py-1 text-xs">
          <ListVideo aria-hidden="true" className="size-3.5" />
          再生リスト
        </span>
      )}
    </button>
  );
};

export default YouTubeEmbed;
