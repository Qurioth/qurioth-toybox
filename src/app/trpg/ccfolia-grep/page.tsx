"use client";

import { useState } from "react";
import CopyTextBox from "@/components/CopyTextBox";
import FileDropZone from "@/components/forms/FileDropZone";
import HorizontalCheckBox from "@/components/forms/HorizontalCheckBox";
import Select from "@/components/forms/Select";
import InfoTooltip from "@/components/InfoTooltip";
import Template from "@/components/Template";
import ToolIntro from "@/components/ToolIntro";
import { LogMotif } from "@/components/ToolMotifs";
import { DICELOG_RESULT } from "@/constants/dicelog";
import {
  ALL_TABS,
  CCFOLIA_LOG_FILE,
  CCFOLIA_LOG_UNREADABLE,
  EXCLUDE_MYTHOS_AND_CREDIT,
  GREP_RESULT_HEADING,
  GROWTH_CHECK,
  GROWTH_CHECK_DESCRIPTION,
  GROWTH_CHECK_EVIDENCE,
  GROWTH_CHECK_RESULT_HEADING,
  SUCCESS_LEVEL,
  TAB_NAME,
} from "@/constants/message";
import type { DiceLog } from "@/types/DiceLog";
import { parseDicelog } from "@/utils/convert-utils";
import {
  countRolls,
  getRollResults,
  grepCharactername,
  grepDicelog,
  grepTabnames,
} from "@/utils/grep-utils";
import {
  collectGrowthChecks,
  formatGrowthChecks,
} from "@/utils/growth-check-utils";
import CharacterPicker from "./CharacterPicker";

const LEVEL_LIST = [
  DICELOG_RESULT.CRITICAL,
  DICELOG_RESULT.SUCCESS,
  DICELOG_RESULT.FAILED,
  DICELOG_RESULT.FUMBLE,
];

/** クリティカルとファンブルの行を目立たせる */
const getLogLineClassName = (text: string) => {
  const results = getRollResults(text);

  if (results.includes(DICELOG_RESULT.FUMBLE)) {
    return "font-semibold text-rose-700 dark:text-rose-400";
  }
  if (results.includes(DICELOG_RESULT.CRITICAL)) {
    return "font-semibold text-amber-700 dark:text-amber-300";
  }
  return undefined;
};

export default function CcfoliaGrepPage() {
  const [fileName, setFileName] = useState("");
  const [dicelog, setDicelog] = useState<DiceLog[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedName, setSelectedName] = useState("");
  const [selectedTab, setSelectedTab] = useState(ALL_TABS);
  const [levels, setLevels] = useState<string[]>([
    DICELOG_RESULT.CRITICAL,
    DICELOG_RESULT.SUCCESS,
  ]);
  const [excludeMythosAndCredit, setExcludeMythosAndCredit] = useState(true);

  /** 読み込んだログに差し替える。前のログの選択が残らないよう、人とタブも選び直す */
  const showLog = (name: string, logs: DiceLog[]) => {
    const names = grepCharactername(logs);
    const isReadable = names.length > 0;
    const [topRoller] = countRolls(logs).keys();

    setFileName(isReadable ? name : "");
    setDicelog(isReadable ? logs : []);
    setErrorMessage(isReadable ? "" : CCFOLIA_LOG_UNREADABLE);
    setSelectedName(topRoller ?? names[0] ?? "");
    setSelectedTab(ALL_TABS);
  };

  const readFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () =>
      showLog(file.name, parseDicelog(reader.result as string));
    reader.onerror = () => showLog(file.name, []);
    reader.readAsText(file);
  };

  // 空文字が「すべて」(タブで絞り込まない)
  const tab = selectedTab === ALL_TABS ? "" : selectedTab;
  const growthChecks = collectGrowthChecks(dicelog, selectedName, tab, {
    excludeMythosAndCredit,
  });

  return (
    <Template>
      <div className="w-full max-w-7xl">
        <ToolIntro
          title="CCFOLIA Log Grep"
          description="CCFOLIA から書き出したログを選ぶと、キャラクターごとの成功・失敗と成長チェックを抜き出します。"
          className="bg-[#0f3a30]"
          motif={<LogMotif />}
          compact={fileName !== ""}
        />
        <FileDropZone
          label={CCFOLIA_LOG_FILE}
          hint="CCFOLIA から書き出した HTML か JSON。ファイルはこのブラウザの中だけで読みます。"
          tone="emerald"
          fileName={fileName}
          onSelectFile={readFile}
        />
        {errorMessage && (
          <p
            role="alert"
            className="mt-3 text-sm font-medium text-rose-700 dark:text-rose-400"
          >
            {errorMessage}
          </p>
        )}
        {fileName && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap items-start gap-x-8 gap-y-4">
              <Select
                label={TAB_NAME}
                selectList={[ALL_TABS, ...grepTabnames(dicelog)]}
                value={selectedTab}
                onChangeSelectBox={setSelectedTab}
              />
              <HorizontalCheckBox
                label={SUCCESS_LEVEL}
                checkItemList={LEVEL_LIST}
                checkedItemList={levels}
                onChangeCheckBox={(level, checked) =>
                  setLevels((current) =>
                    checked
                      ? [...current, level]
                      : current.filter((item) => item !== level),
                  )
                }
              />
              <HorizontalCheckBox
                label={GROWTH_CHECK}
                checkItemList={[EXCLUDE_MYTHOS_AND_CREDIT]}
                checkedItemList={
                  excludeMythosAndCredit ? [EXCLUDE_MYTHOS_AND_CREDIT] : []
                }
                onChangeCheckBox={(_value, checked) =>
                  setExcludeMythosAndCredit(checked)
                }
              />
            </div>
            {/* 横に並ぶ欄は同じ高さに固定して下端を揃え、長い中身は欄の中でスクロールさせる */}
            <div className="grid gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] xl:grid-cols-[19rem_minmax(0,1fr)_17.5rem]">
              <CharacterPicker
                names={grepCharactername(dicelog)}
                counts={countRolls(dicelog, tab)}
                selectedName={selectedName}
                onSelect={setSelectedName}
              />
              <CopyTextBox
                title={GREP_RESULT_HEADING}
                textList={grepDicelog(dicelog, selectedName, levels, tab)}
                getLineClassName={getLogLineClassName}
                className="max-h-[36rem] lg:h-[40rem] lg:max-h-none"
              />
              <CopyTextBox
                title={GROWTH_CHECK_RESULT_HEADING}
                titleAside={
                  <InfoTooltip
                    id="growth-check-description"
                    text={GROWTH_CHECK_DESCRIPTION}
                  />
                }
                textList={formatGrowthChecks(selectedName, growthChecks)}
                className="max-h-[36rem] lg:col-span-2 xl:col-span-1 xl:h-[40rem] xl:max-h-none"
              >
                {growthChecks.length > 0 && (
                  <details className="pt-3">
                    <summary className="cursor-pointer text-sm font-semibold text-gray-900 dark:text-white">
                      {GROWTH_CHECK_EVIDENCE}
                    </summary>
                    <ul className="mt-2 space-y-2 break-all text-xs leading-5 text-gray-700 dark:text-gray-300">
                      {growthChecks.map(({ skill, evidence }) => (
                        <li key={skill}>
                          <span className="font-medium">{skill}</span>
                          {" — "}
                          {evidence.tab === "" ? "" : `[${evidence.tab}] `}
                          {evidence.name} {evidence.content}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </CopyTextBox>
            </div>
          </div>
        )}
      </div>
    </Template>
  );
}
