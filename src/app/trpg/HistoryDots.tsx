"use client";

import { DotGrid } from "@paper-design/shaders-react";

/** TRPG History の帯に敷く点の模様(静止画) */
const HistoryDots = () => (
  <DotGrid
    colorBack="#231a3d"
    colorFill="#c4a8ff"
    size={5}
    gapX={20}
    gapY={20}
    sizeRange={0.5}
    opacityRange={0.95}
    shape="circle"
    minPixelRatio={1}
    className="size-full"
  />
);

export default HistoryDots;
