import type { ScenarioNpc } from "@/types/scenario-npc";

/** Queen of the Sea の NPC・神話生物。NPC カードと CCFOLIA のコマはこのデータから作る */
export const npcs = {
  gin: {
    name: "獺辺 吟",
    kana: "オソベ ギン",
  },
  lucia: {
    name: "ルチア",
  },
} satisfies Record<string, ScenarioNpc>;
