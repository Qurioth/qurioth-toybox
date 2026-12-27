"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { supportsWebGl2 } from "@/utils/webgl-utils";
import { getCoverPattern } from "./scenario-cover-patterns";

// 模様は飾りなので、題名とリンクを出したあとに読み込む
const CoverPatternCanvas = dynamic(() => import("./CoverPatternCanvas"), {
  ssr: false,
});

/**
 * シナリオの表紙の模様。親の大きさいっぱいに敷く。
 * 1ページで使える WebGL の数には上限があるため、画面の近くにある間だけ描く
 */
const ScenarioCoverArt = ({ id, active }: { id: string; active: boolean }) => {
  const pattern = getCoverPattern(id);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current || !supportsWebGl2()) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0"
      style={{ backgroundColor: pattern.colorBack }}
    >
      {visible && (
        <CoverPatternCanvas
          pattern={pattern}
          animated={active && !reducedMotion}
        />
      )}
    </div>
  );
};

export default ScenarioCoverArt;
