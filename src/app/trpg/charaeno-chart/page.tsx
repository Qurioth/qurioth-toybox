"use client";

import CharacterCard from "@/components/CharacterCard";
import FileDropZone from "@/components/forms/FileDropZone";
import SubmitButton from "@/components/forms/SubmitButton";
import Template from "@/components/Template";
import ToolIntro from "@/components/ToolIntro";
import { RadarMotif } from "@/components/ToolMotifs";
import {
  CHARACTER_SHEET_FETCH_FAILED,
  CHARACTER_SHEET_UNEXPECTED_FORMAT,
  CHARACTER_SHEET_URL_INVALID,
  IACHARA_TEXT_UNEXPECTED_FORMAT,
} from "@/constants/message";
import type { CharacterCardData } from "@/types/CharacterCard";

import { type SubmitHandler, useForm } from "react-hook-form";
import {
  toCardDataFrom6th,
  toCardDataFrom7th,
  toCardDataFromIachara7th,
} from "@/utils/character-card-utils";
import {
  type Edition,
  is6thInvestigator,
  is7thInvestigator,
  SHEET_URL_PATTERN,
  toDisplayName,
  toSheetReference,
  toSummaryApiUrl,
} from "@/utils/charaeno-utils";
import { getFetch } from "@/utils/fetch-utils";
import { parseIacharaText } from "@/utils/iachara-utils";
import { cn } from "@/utils/class-utils";
import Link from "next/link";
import { useState } from "react";
import SamplePortrait, { SAMPLE_TILE_CLASS } from "./SamplePortrait";
import { SAMPLES } from "./samples";

type Inputs = {
  url: string;
};

/** 読み込み元。Charaeno のURLか、いあきゃらでテキスト出力したファイルか */
type InputMode = "url" | "file";

const INPUT_MODES: { mode: InputMode; label: string }[] = [
  { mode: "url", label: "Charaeno の URL" },
  { mode: "file", label: "いあきゃらのファイル" },
];

/**
 * 版に応じた検証と変換を通す。どちらの版の形も満たさなければ undefined。
 *
 * 版はURLから決まっているので、レスポンスの中身から版を推測することはしない。
 * 7版のURLに6版の形のJSONが返ってきた場合は、形式が想定と異なるものとして扱う。
 */
const toCardData = (
  edition: Edition,
  summary: unknown,
): CharacterCardData | undefined => {
  if (edition === "7th") {
    return is7thInvestigator(summary)
      ? toCardDataFrom7th({ ...summary, name: toDisplayName(summary.name) })
      : undefined;
  }

  return is6thInvestigator(summary)
    ? toCardDataFrom6th({ ...summary, name: toDisplayName(summary.name) })
    : undefined;
};

export default function CharaenoChartPage() {
  const [characterData, setCharacterData] = useState<CharacterCardData>();
  const [loadError, setLoadError] = useState("");
  const [inputMode, setInputMode] = useState<InputMode>("url");
  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>();

  /** 前のカードを残すと読み込めたように見えるので、失敗したらカードも消す */
  const showError = (message: string) => {
    setCharacterData(undefined);
    setLoadError(message);
  };

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoadError("");

    // 入力欄の検証を通っていれば必ず取れるが、版を確定させるために改めて解析する
    const sheetReference = toSheetReference(data.url);

    if (!sheetReference) {
      showError(CHARACTER_SHEET_URL_INVALID);
      return;
    }

    let summary: unknown;

    try {
      summary = await getFetch(toSummaryApiUrl(sheetReference));
    } catch (error) {
      console.error(error);
      showError(CHARACTER_SHEET_FETCH_FAILED);
      return;
    }

    const cardData = toCardData(sheetReference.edition, summary);

    if (!cardData) {
      showError(CHARACTER_SHEET_UNEXPECTED_FORMAT);
      return;
    }

    setCharacterData(cardData);
  };

  /** いあきゃらでテキスト出力したファイルから読み込む */
  const readIacharaFile = async (file: File) => {
    setLoadError("");

    let investigator: ReturnType<typeof parseIacharaText>;

    try {
      investigator = parseIacharaText(await file.text());
    } catch (error) {
      console.error(error);
      investigator = undefined;
    }

    if (!investigator) {
      showError(IACHARA_TEXT_UNEXPECTED_FORMAT);
      return;
    }

    setCharacterData(
      toCardDataFromIachara7th({
        ...investigator,
        name: toDisplayName(investigator.name),
      }),
    );
  };

  /** 表示中のカードは残し、もう一方の入力欄のエラーだけを消す */
  const changeInputMode = (mode: InputMode) => {
    clearErrors("url");
    setLoadError("");
    setInputMode(mode);
  };

  const isCardShown = characterData !== undefined;

  // 配信では OBS のカスタム CSS で、カードだけを残して映している。
  // - `.chart-extra` は、配信で隠してよいものに付ける。読み込む欄は、カードが出るまでは OBS の中で
  //   操作するので付けず、カードが出たら付ける
  // - 以前から使われている `body > div > main > div > div > div > .flex` でも隠せるよう、
  //   `.chart-extra` にはいちばん外側の要素の直下で `flex` を付け、カードには付けない
  return (
    <Template>
      <div className="w-full max-w-7xl">
        <ToolIntro
          title="CoC Character Chart Card"
          description="Charaeno のシートの URL か、いあきゃら(7版)でテキスト出力したファイルから、能力値のレーダーチャートを作ります。"
          className="bg-[#1e2150]"
          motif={<RadarMotif />}
          compact={isCardShown}
        />
        <div
          className={cn(
            "mb-6 w-full rounded-xl border border-zinc-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950 sm:p-6",
            // カードが出たあとは1行に縮めて残し、続けて別のキャラクターを読み込めるようにする
            isCardShown &&
              "chart-extra flex flex-col gap-3 p-3 dark:bg-slate-950 sm:p-3 md:flex-row md:items-start",
          )}
        >
          <fieldset className={isCardShown ? "shrink-0" : "mb-5"}>
            <legend className="sr-only">読み込み元</legend>
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-slate-800">
              {INPUT_MODES.map(({ mode, label }) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={mode === inputMode}
                  onClick={() => changeInputMode(mode)}
                  className={cn(
                    "rounded-md px-2 py-2 text-xs font-medium text-zinc-600 sm:text-sm transition-colors hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-300 dark:hover:text-white",
                    mode === inputMode &&
                      "bg-white font-bold text-zinc-950 shadow-sm dark:bg-indigo-600 dark:text-white",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
          {inputMode === "url" ? (
            <form onSubmit={handleSubmit(onSubmit)} className="min-w-0 flex-1">
              <label
                htmlFor="character_sheet_url"
                className={cn(
                  "mb-2 block text-sm font-semibold text-zinc-700 dark:text-zinc-200",
                  isCardShown && "sr-only",
                )}
              >
                キャラクターシートの URL
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="url"
                  id="character_sheet_url"
                  className="block w-full min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                  placeholder="https://charaeno.com/7th/…"
                  required
                  // 続けて別の URL を貼れるよう、前の URL を選択しておく
                  onFocus={(event) => event.target.select()}
                  {...register("url", {
                    maxLength: 200,
                    pattern: {
                      // 取得先の組み立てと同じ規則。版を二箇所に書かない
                      value: SHEET_URL_PATTERN,
                      message: CHARACTER_SHEET_URL_INVALID,
                    },
                  })}
                />
                <SubmitButton
                  disabled={isSubmitting}
                  className="shrink-0 bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-300 disabled:opacity-60 dark:bg-indigo-600 dark:hover:bg-indigo-500 dark:focus:ring-indigo-800"
                >
                  {isSubmitting ? "読み込み中…" : "読み込む"}
                </SubmitButton>
              </div>
              {errors.url && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                  {errors.url.message}
                </p>
              )}
            </form>
          ) : (
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "mb-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200",
                  isCardShown && "sr-only",
                )}
              >
                7版のシートをテキスト出力したファイル
              </p>
              {/* 切り替えても枠の大きさが変わらないよう、URL の入力欄(スマホではボタンも含む)と高さを揃える */}
              <FileDropZone
                label="いあきゃらのテキストファイル"
                tone="indigo"
                onSelectFile={readIacharaFile}
                className="h-[94px] rounded-lg border sm:h-[42px]"
              />
            </div>
          )}
          {loadError && (
            <p
              role="alert"
              className="mt-3 text-sm text-red-600 dark:text-red-400"
            >
              {loadError}
            </p>
          )}
        </div>
        {characterData ? (
          <div className="mx-auto w-full max-w-[858px]">
            <CharacterCard data={characterData} />
          </div>
        ) : (
          <section
            aria-labelledby="samples"
            className="chart-extra flex w-full flex-col gap-3"
          >
            <h2
              id="samples"
              className="font-bold text-zinc-900 dark:text-white"
            >
              サンプルで見てみる
            </h2>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
              {SAMPLES.map(({ id, investigator }) => (
                <Link
                  key={id}
                  href={`/trpg/charaeno-chart/sample-character?id=${id}`}
                  className={SAMPLE_TILE_CLASS}
                >
                  <SamplePortrait investigator={investigator} />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </Template>
  );
}
