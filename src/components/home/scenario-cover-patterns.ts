import type {
  DitheringProps,
  DotOrbitProps,
  GodRaysProps,
  MetaballsProps,
  NeuroNoiseProps,
} from "@paper-design/shaders-react";

/** シナリオの表紙の模様。`colorBack` は、模様を描けないときの表紙の地の色にも使う */
export type CoverPattern = { colorBack: string } & (
  | { type: "neuroNoise"; params: NeuroNoiseProps }
  | { type: "dithering"; params: DitheringProps }
  | { type: "dotOrbit"; params: DotOrbitProps }
  | { type: "metaballs"; params: MetaballsProps }
  | { type: "godRays"; params: GodRaysProps }
);

/** 専用の模様が無いシナリオの表紙 */
export const DEFAULT_COVER_PATTERN: CoverPattern = {
  type: "neuroNoise",
  colorBack: "#1b2436",
  params: {
    colorFront: "#e2e8f0",
    colorMid: "#64748b",
    brightness: 0.05,
    contrast: 0.3,
    scale: 1.2,
  },
};

/**
 * シナリオごとの表紙の模様。キーは scenario-list.ts のシナリオID。
 * 題名から連想できる模様を選ぶ。無いシナリオは DEFAULT_COVER_PATTERN になる。
 */
export const COVER_PATTERNS: Record<string, CoverPattern> = {
  // ブラウン管の走査線のような粗いドット
  GodIsInTheTv: {
    type: "dithering",
    colorBack: "#1a0b2e",
    params: {
      colorFront: "#e0457b",
      shape: "wave",
      type: "8x8",
      size: 3,
      scale: 0.75,
    },
  },
  // 星海
  ThePrisonerInTheGlassCageDreamsInTheSeaOfStars: {
    type: "dotOrbit",
    colorBack: "#0b1030",
    params: {
      colors: ["#fff3c4", "#8fb8ff", "#ffffff"],
      stepsPerColor: 2,
      size: 0.42,
      sizeRange: 0.95,
      spreading: 1,
      scale: 0.2,
    },
  },
  // 泡沫。題名に重ならないよう左下に寄せる
  BubbleOnWetHands: {
    type: "metaballs",
    colorBack: "#0b5563",
    params: {
      colors: ["#8fdbe0", "#4fb3bf", "#d8f6f3"],
      count: 11,
      size: 0.42,
      scale: 1.15,
      offsetX: -0.22,
      offsetY: 0.12,
    },
  },
  // 夜の駅に入ってくる列車の前照灯
  SilentJourney: {
    type: "godRays",
    colorBack: "#14201c",
    params: {
      colors: ["#e8b45cb3", "#c98a3a80", "#ffe9b899"],
      colorBloom: "#ffcf7a",
      bloom: 0.2,
      intensity: 0.45,
      density: 0.12,
      spotty: 0.6,
      midSize: 0.05,
      midIntensity: 0.6,
      offsetX: 0.18,
      offsetY: 0.12,
    },
  },
};
