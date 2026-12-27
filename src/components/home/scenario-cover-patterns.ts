import type {
  DitheringProps,
  DotOrbitProps,
  GodRaysProps,
  GrainGradientProps,
  MetaballsProps,
  NeuroNoiseProps,
  PerlinNoiseProps,
  SimplexNoiseProps,
  SmokeRingProps,
  SpiralProps,
  SwirlProps,
  VoronoiProps,
  WarpProps,
} from "@paper-design/shaders-react";

/** シナリオの表紙の模様。`colorBack` は、模様を描けないときの表紙の地の色にも使う */
export type CoverPattern = { colorBack: string } & (
  | { type: "neuroNoise"; params: NeuroNoiseProps }
  | { type: "dithering"; params: DitheringProps }
  | { type: "dotOrbit"; params: DotOrbitProps }
  | { type: "metaballs"; params: MetaballsProps }
  | { type: "godRays"; params: GodRaysProps }
  | { type: "grainGradient"; params: GrainGradientProps }
  | { type: "perlinNoise"; params: PerlinNoiseProps }
  | { type: "simplexNoise"; params: SimplexNoiseProps }
  | { type: "smokeRing"; params: SmokeRingProps }
  | { type: "spiral"; params: SpiralProps }
  | { type: "swirl"; params: SwirlProps }
  | { type: "voronoi"; params: VoronoiProps }
  | { type: "warp"; params: WarpProps }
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
 * 一覧はネタバレを避けたい人も見るため、真相に関わるものは模様にしない。
 */
const COVER_PATTERNS: Record<string, CoverPattern> = {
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
  // 教会のステンドグラス
  AgnusDeiQuiTollisPeccataMundi: {
    type: "voronoi",
    colorBack: "#17121c",
    params: {
      colors: ["#7a1f33", "#1f4f7a", "#c79a3e", "#2f6b57"],
      stepsPerColor: 2,
      colorGlow: "#fff0c9",
      colorGap: "#17121c",
      distortion: 0.35,
      gap: 0.05,
      glow: 0.2,
      scale: 0.45,
    },
  },
  // 原題の Dornröschen(茨姫)から、薔薇の花弁
  DasDornroschenDesWahnsinnigenKonigs: {
    type: "swirl",
    colorBack: "#2a0711",
    params: {
      colors: ["#d9687c", "#a32640", "#5c1024"],
      bandCount: 3,
      twist: 0.45,
      center: 0.1,
      proportion: 0.55,
      softness: 0.35,
      noiseFrequency: 0.5,
      noise: 0.45,
    },
  },
  // 山間の霧
  TheSoundOfSteppingOnFog: {
    type: "perlinNoise",
    colorBack: "#3d4f57",
    params: {
      colorFront: "#c9d6d8",
      proportion: 0.4,
      softness: 1,
      octaveCount: 2,
      persistence: 0.5,
      lacunarity: 2,
      scale: 4,
    },
  },
  // 水族館の水面
  QueenOfTheSea: {
    type: "voronoi",
    colorBack: "#0a4f9c",
    params: {
      colors: ["#0f6fc4", "#0a4f9c", "#1b8ad6"],
      stepsPerColor: 2,
      colorGlow: "#0a4f9c",
      colorGap: "#a9e6fb",
      distortion: 0.5,
      gap: 0.03,
      glow: 0.3,
      scale: 0.6,
    },
  },
  // 蠢くもの
  PalateOfTheCrawling: {
    type: "warp",
    colorBack: "#2b0b12",
    params: {
      colors: ["#2b0b12", "#8c2f3c", "#4a121d", "#c46a6a"],
      proportion: 0.4,
      softness: 0.8,
      distortion: 0.3,
      swirl: 0.7,
      swirlIterations: 8,
      shape: "stripes",
      shapeScale: 0.15,
    },
  },
  // 巡る運
  TheSmileOfTheBangsLessGoddess: {
    type: "spiral",
    colorBack: "#1d2440",
    params: {
      colorFront: "#d9b25f",
      density: 0.85,
      distortion: 0.3,
      strokeWidth: 0.1,
      strokeTaper: 0,
      softness: 0.3,
      scale: 0.7,
    },
  },
  // 体の中で増えていくもの
  Parasite: {
    type: "simplexNoise",
    colorBack: "#1c2a1c",
    params: {
      colors: ["#1c2a1c", "#3f5a33", "#8fa35a", "#26392a"],
      stepsPerColor: 3,
      softness: 0,
      scale: 0.5,
    },
  },
  // 影
  ShadowFeather: {
    type: "smokeRing",
    colorBack: "#0e0c16",
    params: {
      colors: ["#8d86ad", "#3b3557"],
      noiseScale: 2.5,
      noiseIterations: 8,
      radius: 0.3,
      thickness: 0.6,
      innerShape: 0.8,
      scale: 1.2,
    },
  },
  // 夜に広がる音
  Nocturne: {
    type: "grainGradient",
    colorBack: "#0c0a24",
    params: {
      colors: ["#6d4bd1", "#2b3f9e", "#d98bd0"],
      softness: 0.5,
      intensity: 0.4,
      noise: 0.3,
      shape: "ripple",
    },
  },
};

/** シナリオの表紙の模様。専用の模様が無ければ共通の模様 */
export const getCoverPattern = (id: string): CoverPattern =>
  COVER_PATTERNS[id] ?? DEFAULT_COVER_PATTERN;
