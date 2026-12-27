import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SLIDE_INTERVAL } from "@/components/home/HomeHero";
import { HOME_COVER_ALBUM } from "@/constants/photograph";
import { DarkModeProvider } from "@/contexts/dark-mode-context";
import { albums } from "@/data/photograph/albums";
import scenarios from "@/data/scenario/scenario-list";
import { sortAlbums } from "@/utils/photograph-utils";
import HomePage from "./page";

const renderPage = () =>
  render(
    <DarkModeProvider>
      <HomePage />
    </DarkModeProvider>,
  );

afterEach(() => {
  vi.useRealTimers();
});

describe("HomePage", () => {
  it("指定したアルバムから始まり、アルバムへリンクする", () => {
    renderPage();

    expect(
      screen.getByRole("link", { name: albums[HOME_COVER_ALBUM].title }),
    ).toHaveAttribute("href", `/other/photograph/${HOME_COVER_ALBUM}`);
  });

  it("一定時間で、撮影日の新しい順に次のアルバムへ切り替わる", () => {
    vi.useFakeTimers();
    const { container } = renderPage();
    const next = sortAlbums(albums).filter(
      ({ slug }) => slug !== HOME_COVER_ALBUM,
    )[0];

    act(() => vi.advanceTimersByTime(SLIDE_INTERVAL));
    const loading = container.querySelector("main section img.opacity-0");
    if (!loading) throw new Error("次の写真を読み込んでいない");
    fireEvent.load(loading);

    expect(screen.getByRole("link", { name: next.title })).toHaveAttribute(
      "href",
      `/other/photograph/${next.slug}`,
    );
  });

  it("シナリオ一覧の先頭4本の表紙が、詳細ページへのリンクとして並ぶ", () => {
    renderPage();

    const covers = screen.getAllByRole("heading", { level: 3 });
    const expected = Object.entries(scenarios).slice(0, 4);

    expect(covers.map(({ textContent }) => textContent)).toEqual(
      expected.map(([, { title }]) => title),
    );
    expect(
      covers.map((cover) => cover.closest("a")?.getAttribute("href")),
    ).toEqual(expected.map(([id]) => `/trpg/scenario/${id}`));
  });

  it("シナリオの本数を登録データから数え、各一覧へリンクする", () => {
    renderPage();

    for (const [name, href] of [
      [`${Object.keys(scenarios).length}本すべて見る`, "/trpg/scenario"],
      ["Photograph", "/other/photograph"],
      ["Movie", "/other/movie"],
    ]) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });
});

describe("HOME_COVER_ALBUM", () => {
  it("存在するアルバムを指している(書き間違えると最新のアルバムに変わってしまうため)", () => {
    expect(Object.keys(albums)).toContain(HOME_COVER_ALBUM);
  });
});
