"use client";

import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";

export type HeroPhoto = {
  slug: string;
  title: string;
  src: string;
  srcSet: string;
};

type Layers = {
  /** 切り替わる前の写真。新しい写真がふわっと重なる間、下に残す */
  previous: number | null;
  current: number;
  /** 読み込み中の次の写真 */
  loading: number | null;
};

/**
 * トップの写真。写真そのものは動かさず、切り替えのときだけ重ねて入れ替える
 * (揺らす表現は酔いやすいため採らなかった。ADR-0020)。
 */
const HomeHero = ({ photos }: { photos: HeroPhoto[] }) => {
  const [{ previous, current, loading }, setLayers] = useState<Layers>({
    previous: null,
    current: 0,
    loading: null,
  });
  const shown = photos[current];

  const loadNext = () => {
    if (loading !== null) return;
    setLayers({
      previous: null,
      current,
      loading: (current + 1) % photos.length,
    });
  };

  // 読み込みに失敗しても止まらないよう、失敗時も次へ進める(地の色と題名は出る)
  const showLoaded = () => {
    if (loading === null) return;
    setLayers({ previous: current, current: loading, loading: null });
  };

  return (
    <section className="relative flex h-[74svh] max-h-[680px] min-h-[440px] flex-col justify-end overflow-hidden bg-cyan-950 text-white">
      {[previous, current, loading].map((index) => {
        if (index === null || !photos[index]) return null;
        const { slug, src, srcSet } = photos[index];
        const isLoading = index === loading;

        return (
          // biome-ignore lint/performance/noImgElement: Worker が幅ごとに用意した画像を配信するため、next/image の変換は使わない(ADR-0017)
          <img
            key={slug}
            src={src}
            srcSet={srcSet}
            sizes="100vw"
            alt=""
            fetchPriority="high"
            onLoad={isLoading ? showLoaded : undefined}
            onError={isLoading ? showLoaded : undefined}
            className={clsx(
              "absolute inset-0 size-full object-cover",
              isLoading && "opacity-0",
              index === current &&
                previous !== null &&
                "duration-700 animate-in fade-in motion-reduce:animate-none",
            )}
          />
        );
      })}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgb(3_18_28/0.55),transparent_28%,transparent_42%,rgb(3_18_28/0.8))]"
      />
      <div className="relative flex flex-wrap items-end justify-between gap-6 px-4 pb-5 sm:px-8 sm:pb-8">
        <div>
          <h1 className="text-4xl font-extrabold leading-none tracking-tight sm:text-5xl lg:text-6xl">
            Welcome to
            <br />
            {"Qurioth's Toybox"}
          </h1>
          <p className="mt-3 text-sm sm:text-base">
            Quriothが自由気ままに遊んでいるホームページです。
          </p>
        </div>
        {shown && (
          <div className="flex items-center gap-4 text-sm">
            <p aria-live="polite">
              <Link
                href={`/other/photograph/${shown.slug}`}
                className="underline underline-offset-4 hover:decoration-2"
              >
                {shown.title}
              </Link>
            </p>
            {photos.length > 1 && (
              <button
                type="button"
                onClick={loadNext}
                className="min-h-11 rounded-full bg-slate-950/60 px-5 font-semibold transition-colors hover:bg-slate-950/80 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
              >
                次の写真
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default HomeHero;
