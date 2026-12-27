"use client";

import clsx from "clsx";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { supportsWebGl2 } from "@/utils/webgl-utils";
import {
  COVER_PATTERNS,
  DEFAULT_COVER_PATTERN,
} from "./scenario-cover-patterns";

// 模様は飾りなので、題名とリンクを出したあとに読み込む
const CoverPatternCanvas = dynamic(() => import("./CoverPatternCanvas"), {
  ssr: false,
});

/** ひらがな・カタカナ・漢字を含むか。英語だけの題名は縦書きだと読みにくいため、横書きにする */
const hasJapanese = (text: string) => /[぀-ヿ一-鿿]/.test(text);

type Props = {
  id: string;
  title: string;
  system: string;
};

/** シナリオ1本の表紙。全体が詳細ページへのリンクで、カーソルやフォーカスが乗った間だけ模様が動く */
const ScenarioCover = ({ id, title, system }: Props) => {
  const pattern = COVER_PATTERNS[id] ?? DEFAULT_COVER_PATTERN;
  const vertical = hasJapanese(title);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [active, setActive] = useState(false);
  const [canDraw, setCanDraw] = useState(false);

  useEffect(() => {
    setCanDraw(supportsWebGl2());
  }, []);

  return (
    <Link
      href={`/trpg/scenario/${id}`}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      style={{ backgroundColor: pattern.colorBack }}
      className="relative isolate flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-l-md rounded-r-xl p-3.5 text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 sm:p-5"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        {canDraw && (
          <CoverPatternCanvas
            pattern={pattern}
            animated={active && !reducedMotion}
          />
        )}
      </div>
      {/* 模様の上でも文字が読めるよう、文字のある側だけ地の色に近づける */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: vertical
            ? `linear-gradient(90deg, transparent 40%, ${pattern.colorBack}cc 78%), linear-gradient(transparent 70%, ${pattern.colorBack}cc 90%)`
            : `linear-gradient(${pattern.colorBack}dd 25%, transparent 60%, ${pattern.colorBack}cc 85%)`,
        }}
      />
      <h3
        className={clsx(
          "text-balance font-mincho [word-break:auto-phrase] text-xl font-semibold leading-snug sm:text-2xl md:text-xl lg:text-3xl",
          vertical &&
            "max-h-[80%] self-end tracking-wider [writing-mode:vertical-rl]",
        )}
      >
        {title}
      </h3>
      <p className="text-xs sm:text-sm">{system}</p>
    </Link>
  );
};

export default ScenarioCover;
