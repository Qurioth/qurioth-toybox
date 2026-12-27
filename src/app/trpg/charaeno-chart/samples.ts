import fugakuRairi from "@/data/sample-character/fugaku-rairi.json";
import hamuroAmana from "@/data/sample-character/hamuro-amana.json";
import hamuroMichiharu from "@/data/sample-character/hamuro-michiharu.json";
import hazamaKureha from "@/data/sample-character/hazama-kureha.json";
import kawasakiSora from "@/data/sample-character/kawasaki-sora.json";
import yamatoAkira from "@/data/sample-character/yamato-akira.json";
import type { Investigator } from "@/types/Charaeno7th";

export type Sample = {
  /** サンプルのページで、この人を選んだ状態にする URL(`?id=`)に使う */
  id: string;
  investigator: Investigator;
};

export const SAMPLES: Sample[] = [
  { id: "hamuro-michiharu", investigator: hamuroMichiharu },
  { id: "hamuro-amana", investigator: hamuroAmana },
  { id: "hazama-kureha", investigator: hazamaKureha },
  { id: "yamato-akira", investigator: yamatoAkira },
  { id: "fugaku-rairi", investigator: fugakuRairi },
  { id: "kawasaki-sora", investigator: kawasakiSora },
];
