import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { DarkModeProvider } from "@/contexts/dark-mode-context";
import CcfoliaGrepPage from "./page";

const sampleLogHtml = `
  <p style="margin: 0px;"><span> [メイン]</span><span>キャラクター太郎</span> :<span>1d100&lt;=50 ＞ 23 ＞ 成功</span></p>
  <p style="margin: 0px;"><span> [メイン]</span><span>キャラクター花子</span> :<span>1d100&lt;=50 ＞ 88 ＞ 失敗</span></p>
`;

const sampleLogJson = JSON.stringify({
  messages: [
    {
      name: "呼子 星華",
      text: "CC<=30 【回避】",
      type: "text",
      channelName: "main",
      extend: {
        roll: {
          result:
            "(1D100<=30) ボーナス・ペナルティダイス[0] ＞ 88 ＞ 88 ＞ 失敗",
          success: false,
          failure: true,
          critical: false,
          fumble: false,
        },
      },
    },
    {
      name: "",
      text: "[ 呼子 星華 ] SAN : 60 → 59",
      type: "system",
      channelName: "main",
    },
    {
      name: "面高 佑",
      text: "こんにちは",
      type: "text",
      channelName: "other",
    },
  ],
  images: {},
});

/** 成長チェックの確認用。CC コマンドのロール行を JSON メッセージの形で組み立てる */
const rollMessage = (
  name: string,
  text: string,
  tail: string,
  channelName = "main",
) => ({
  name,
  text,
  type: "text",
  channelName,
  extend: {
    roll: {
      result: `(1D100<=50) ボーナス・ペナルティダイス[0] ＞ 10 ＞ ${tail}`,
    },
  },
});

const growthCheckLogJson = JSON.stringify({
  messages: [
    rollMessage("アリス", "CC<=50 【目星】", "10 ＞ レギュラー成功"),
    rollMessage("アリス", "CC<=50 【DEX】", "10 ＞ ハード成功"),
    rollMessage(
      "アリス",
      "CC1<=50 【聞き耳】",
      "10, 20 ＞ 10 ＞ レギュラー成功",
    ),
    rollMessage("アリス", "CC<=50 【図書館】", "70 ＞ 失敗"),
    rollMessage("アリス", "CC<=50 【クトゥルフ神話】", "5 ＞ ハード成功"),
    rollMessage(
      "アリス",
      "CC<=50 【応急手当】",
      "10 ＞ レギュラー成功",
      "other",
    ),
  ],
});

const renderPage = () =>
  render(
    <DarkModeProvider>
      <CcfoliaGrepPage />
    </DarkModeProvider>,
  );

/** ログを読み込ませ、キャラクターのボタンが並ぶまで待つ */
const uploadLog = async (
  user: ReturnType<typeof userEvent.setup>,
  content: string,
  name = "log.json",
) => {
  await user.upload(
    screen.getByLabelText("CCFOLIA LOG FILE"),
    new File([content], name),
  );
  await screen.findByText(name);
};

const characterButton = (name: string) =>
  screen.getByRole("button", { name: new RegExp(`^${name}`) });

// 技能名はコピー用の一覧(<p>)と根拠行(<span>)の両方に出るため、一覧側は <p> に絞って確認する
const growthSkill = (skill: string) =>
  screen.queryByText(`- \`${skill}\``, { selector: "p" });

describe("ccfolia-grep page", () => {
  it("読み込む前は、結果も条件も出さない", () => {
    renderPage();

    expect(screen.queryByText("ログ抽出結果")).not.toBeInTheDocument();
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });

  it("読み込むと判定のある人が選ばれて結果が出て、ボタンで切り替わる", async () => {
    const user = userEvent.setup();
    renderPage();
    await uploadLog(user, sampleLogHtml, "log.html");
    await user.click(screen.getByRole("checkbox", { name: "失敗" }));

    const taro = "[メイン] キャラクター太郎 1d100<=50 ＞ 23 ＞ 成功";
    const hanako = "[メイン] キャラクター花子 1d100<=50 ＞ 88 ＞ 失敗";
    expect(characterButton("キャラクター太郎")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByText(taro)).toBeInTheDocument();
    expect(screen.queryByText(hanako)).not.toBeInTheDocument();

    await user.click(characterButton("キャラクター花子"));
    expect(screen.getByText(hanako)).toBeInTheDocument();
    expect(screen.queryByText(taro)).not.toBeInTheDocument();
  });

  it("ファイルを枠に落としても読み込める", async () => {
    renderPage();

    fireEvent.drop(screen.getByLabelText("CCFOLIA LOG FILE"), {
      dataTransfer: { files: [new File([sampleLogHtml], "dropped.html")] },
    });

    expect(await screen.findByText("dropped.html")).toBeInTheDocument();
  });

  it("成功度のチェックを変えると、その場で結果が変わる", async () => {
    const user = userEvent.setup();
    renderPage();
    await uploadLog(user, sampleLogHtml);

    const line = "[メイン] キャラクター太郎 1d100<=50 ＞ 23 ＞ 成功";
    expect(screen.getByText(line)).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "成功" }));
    expect(screen.queryByText(line)).not.toBeInTheDocument();
  });

  it("JSON形式でもロール行が1行にまとまり、発言だけの人も選べる", async () => {
    const user = userEvent.setup();
    renderPage();
    await uploadLog(user, sampleLogJson);

    // system 行(名前なし)は混ざらない
    expect(
      screen
        .getAllByRole("button", { pressed: false })
        .map((button) => button.textContent),
    ).toEqual(["面高 佑"]);
    expect(characterButton("呼子 星華")).toHaveTextContent("失敗 1");

    await user.click(screen.getByRole("checkbox", { name: "失敗" }));
    expect(
      screen.getByText(
        "[main] 呼子 星華 CC<=30 【回避】 (1D100<=30) ボーナス・ペナルティダイス[0] ＞ 88 ＞ 88 ＞ 失敗",
      ),
    ).toBeInTheDocument();
  });

  it("読めないファイルではエラーを出し、前のログの結果を残さない", async () => {
    const user = userEvent.setup();
    renderPage();
    await uploadLog(user, sampleLogHtml);

    await user.upload(
      screen.getByLabelText("CCFOLIA LOG FILE"),
      new File(['{ "messages": ['], "broken.json"),
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "読み込めませんでした",
    );
    expect(screen.queryByText("ログ抽出結果")).not.toBeInTheDocument();
  });

  it("別のログを読み込むと、人とタブの選択が新しいログのものに変わる", async () => {
    const user = userEvent.setup();
    renderPage();
    await uploadLog(user, growthCheckLogJson);
    const tabSelect = () => screen.getByRole("combobox", { name: "タブ" });
    await user.selectOptions(tabSelect(), "other");

    await uploadLog(user, sampleLogHtml, "log.html");

    expect(tabSelect()).toHaveValue("すべて");
    // HTML の "[メイン]" も括弧なしのタブ名として選択肢に出る
    expect(
      within(tabSelect())
        .getAllByRole("option")
        .map((option) => option.textContent),
    ).toEqual(["すべて", "メイン"]);
    expect(screen.queryByText("**アリス**")).not.toBeInTheDocument();
    expect(screen.getAllByText("**キャラクター太郎**")).toHaveLength(2);
  });

  it("コピーすると、Discord に貼る形の文面が入る", async () => {
    const user = userEvent.setup();
    renderPage();
    await uploadLog(user, sampleLogHtml);

    await user.click(
      screen.getByRole("button", { name: "ログ抽出結果をコピー" }),
    );

    expect(await navigator.clipboard.readText()).toBe(
      [
        "**キャラクター太郎**",
        "```",
        "[メイン] キャラクター太郎 1d100<=50 ＞ 23 ＞ 成功",
        "```",
      ].join("\n"),
    );
  });

  it("成長チェックの対象だけが一覧に出て、根拠の判定行も表示される", async () => {
    const user = userEvent.setup();
    renderPage();
    await uploadLog(user, growthCheckLogJson);

    expect(growthSkill("【目星】")).toBeInTheDocument();
    expect(growthSkill("【応急手当】")).toBeInTheDocument();
    // 特性値 / ボーナスダイス付き / 失敗のみ / クトゥルフ神話(初期状態は除外)は載らない
    for (const skill of [
      "【DEX】",
      "【聞き耳】",
      "【図書館】",
      "【クトゥルフ神話】",
    ]) {
      expect(growthSkill(skill)).not.toBeInTheDocument();
    }
    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === "LI" &&
          (element.textContent ?? "").includes(
            "【目星】 — [main] アリス CC<=50 【目星】 (1D100<=50)",
          ),
      ),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("checkbox", { name: "クトゥルフ神話・信用を除外する" }),
    );
    expect(growthSkill("【クトゥルフ神話】")).toBeInTheDocument();
  });

  it("成功度のチェックを外しても成長チェック一覧は変わらない", async () => {
    const user = userEvent.setup();
    renderPage();
    await uploadLog(user, growthCheckLogJson);

    await user.click(screen.getByRole("checkbox", { name: "成功" }));
    await user.click(screen.getByRole("checkbox", { name: "クリティカル" }));

    expect(growthSkill("【目星】")).toBeInTheDocument();
  });

  it("タブを選ぶと、回数・結果・成長チェックがそのタブの分だけになる", async () => {
    const user = userEvent.setup();
    renderPage();
    await uploadLog(user, growthCheckLogJson);
    expect(characterButton("アリス")).toHaveTextContent("成功 5");

    await user.selectOptions(
      screen.getByRole("combobox", { name: "タブ" }),
      "other",
    );

    expect(characterButton("アリス")).toHaveTextContent("成功 1");
    expect(screen.getByText(/^\[other\] アリス/)).toBeInTheDocument();
    expect(screen.queryByText(/^\[main\] アリス/)).not.toBeInTheDocument();
    expect(growthSkill("【応急手当】")).toBeInTheDocument();
    expect(growthSkill("【目星】")).not.toBeInTheDocument();
  });
});
