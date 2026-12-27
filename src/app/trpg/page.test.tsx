import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TRPG_HISTORY_URL } from "@/constants/trpg";
import { DarkModeProvider } from "@/contexts/dark-mode-context";
import scenarios from "@/data/scenario/scenario-list";
import TrpgPage from "./page";

vi.mock("@/data/youtube/trpg/youtube-id", () => ({
  replayVideos: [
    { playlistId: "bare", scenarioName: "サムネイルの指定なし" },
    {
      playlistId: "list",
      thumbnailVideoId: "thumb",
      scenarioName: "再生リスト",
    },
    { videoId: "v1", scenarioName: "公開1" },
    { videoId: "locked", scenarioName: "限定公開", passwords: ["鍵"] },
    { videoId: "v2", scenarioName: "公開2" },
    { videoId: "v3", scenarioName: "公開3" },
  ],
}));

const renderPage = () =>
  render(
    <DarkModeProvider>
      <TrpgPage />
    </DarkModeProvider>,
  );

const headingLinks = (region: string) =>
  within(screen.getByRole("region", { name: region }))
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.closest("a")?.getAttribute("href"));

describe("TrpgPage", () => {
  it("シナリオ一覧の先頭6本の表紙が、詳細ページへのリンクとして並ぶ", () => {
    renderPage();

    expect(headingLinks("Scenario")).toEqual(
      Object.keys(scenarios)
        .slice(0, 6)
        .map((id) => `/trpg/scenario/${id}`),
    );
  });

  it("限定公開とサムネイルの無い再生リストを除いた最新3件を、YouTube へのリンクで出す", () => {
    renderPage();

    expect(headingLinks("Replay")).toEqual([
      "https://www.youtube.com/playlist?list=list",
      "https://www.youtube.com/watch?v=v1",
      "https://www.youtube.com/watch?v=v2",
    ]);
    const region = screen.getByRole("region", { name: "Replay" });
    expect(region.querySelector("img")).toHaveAttribute(
      "src",
      "https://i.ytimg.com/vi/thumb/hqdefault.jpg",
    );
    expect(screen.queryByText("限定公開")).not.toBeInTheDocument();
  });

  it("件数を登録データから数え、各一覧へリンクする", () => {
    renderPage();

    for (const [name, href] of [
      [`${Object.keys(scenarios).length}本すべて見る`, "/trpg/scenario"],
      ["6件すべて見る", "/trpg/replay"],
    ]) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("TRPG History を別タブで開く", () => {
    renderPage();

    const link = screen.getByRole("link", { name: /TRPG History/ });
    expect(link).toHaveAttribute("href", TRPG_HISTORY_URL);
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("3つのツールへリンクする", () => {
    renderPage();

    expect(headingLinks("Tools")).toEqual([
      "/trpg/ccfolia-grep",
      "/trpg/charaeno-chart",
      "/trpg/connection-table",
    ]);
  });
});
