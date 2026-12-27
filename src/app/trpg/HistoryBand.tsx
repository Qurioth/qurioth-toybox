"use client";

import { ExternalLink } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { TRPG_HISTORY_URL } from "@/constants/trpg";
import { supportsWebGl2 } from "@/utils/webgl-utils";

// 模様は飾りなので、文字とリンクを出したあとに読み込む
const HistoryDots = dynamic(() => import("./HistoryDots"), { ssr: false });

/** セッションの記録(Notion)への入口。点の1つ1つを、遊んだ1回に見立てる */
const HistoryBand = () => {
  const [canDraw, setCanDraw] = useState(false);

  useEffect(() => {
    setCanDraw(supportsWebGl2());
  }, []);

  return (
    <a
      href={TRPG_HISTORY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="relative isolate flex min-h-44 items-end justify-between gap-6 overflow-hidden rounded-l-md rounded-r-xl bg-[#231a3d] p-5 text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 sm:p-8"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        {canDraw && <HistoryDots />}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#231a3df2_25%,#231a3d99_55%,transparent)]"
      />
      <div>
        <h2 className="text-2xl font-extrabold sm:text-3xl">TRPG History</h2>
        <p className="mt-2 max-w-md text-sm leading-6 sm:text-base">
          これまでに遊んだ・回したセッションの記録。年別・GM別の回数や、キャラクター、シナリオの一覧も見られます。
        </p>
      </div>
      <span className="inline-flex shrink-0 items-center gap-1.5 text-sm">
        Notion
        <ExternalLink aria-label="外部サイトで開く" className="size-4" />
      </span>
    </a>
  );
};

export default HistoryBand;
