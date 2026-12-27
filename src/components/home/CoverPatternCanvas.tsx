"use client";

import {
  Dithering,
  DotOrbit,
  GodRays,
  Metaballs,
  NeuroNoise,
} from "@paper-design/shaders-react";
import type { CoverPattern } from "./scenario-cover-patterns";

/** 動き始めの0フレーム目は模様がまばらなので、少し進めた時点の絵を止め絵にする */
const STILL_FRAME = 9000;

type Props = {
  pattern: CoverPattern;
  animated: boolean;
};

/** 表紙の模様。`animated` でない間は1枚描いて止まり、描画の負荷はかからない */
const CoverPatternCanvas = ({ pattern, animated }: Props) => {
  const common = {
    colorBack: pattern.colorBack,
    speed: animated ? 1 : 0,
    frame: STILL_FRAME,
    minPixelRatio: 1,
    className: "size-full",
  };

  switch (pattern.type) {
    case "neuroNoise":
      return <NeuroNoise {...pattern.params} {...common} />;
    case "dithering":
      return <Dithering {...pattern.params} {...common} />;
    case "dotOrbit":
      return <DotOrbit {...pattern.params} {...common} />;
    case "metaballs":
      return <Metaballs {...pattern.params} {...common} />;
    case "godRays":
      return <GodRays {...pattern.params} {...common} />;
  }
};

export default CoverPatternCanvas;
