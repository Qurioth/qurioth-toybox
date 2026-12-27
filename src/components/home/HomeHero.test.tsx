import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HomeHero, { SLIDE_INTERVAL } from "./HomeHero";

const photo = (slug: string) => ({
  slug,
  title: `アルバム${slug}`,
  src: `https://example.com/${slug}.webp`,
  srcSet: "",
});

const wait = (time: number) => act(() => vi.advanceTimersByTime(time));
const loadingImage = (container: HTMLElement) =>
  container.querySelector("img.opacity-0");
/** 読み込み中の写真に、読み込みの成功か失敗を知らせる */
const finishLoading = (
  container: HTMLElement,
  result: "load" | "error" = "load",
) => {
  const image = loadingImage(container);
  if (!image) throw new Error("読み込み中の写真が無い");
  fireEvent[result](image);
};
/** 今の写真のアルバムへのリンク(右のボタンは行き先が変わらない) */
const albumLink = () => screen.getByRole("link", { name: /^アルバム[a-z]$/ });
const renderHero = (...slugs: string[]) =>
  render(<HomeHero photos={slugs.map(photo)} />).container;

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("HomeHero", () => {
  it("一定時間ごとに次のアルバムへ進み、最後の次は最初に戻る", () => {
    const container = renderHero("a", "b", "c");

    for (const slug of ["b", "c", "a"]) {
      wait(SLIDE_INTERVAL);
      finishLoading(container);
      expect(albumLink()).toHaveTextContent(`アルバム${slug}`);
      expect(albumLink()).toHaveAttribute("href", `/other/photograph/${slug}`);
    }
  });

  it("次の写真を読み込み終えるまで、今のアルバムのままにする", () => {
    const container = renderHero("a", "b");

    wait(SLIDE_INTERVAL * 3);
    expect(albumLink()).toHaveTextContent("アルバムa");

    finishLoading(container);
    expect(albumLink()).toHaveTextContent("アルバムb");
  });

  it("写真の読み込みに失敗しても、次へ進む", () => {
    const container = renderHero("a", "b");

    wait(SLIDE_INTERVAL);
    finishLoading(container, "error");

    expect(albumLink()).toHaveTextContent("アルバムb");
  });

  it.each([
    ["カーソルが乗っている", fireEvent.pointerEnter, fireEvent.pointerLeave],
    ["フォーカスがある", fireEvent.focus, fireEvent.blur],
  ])("アルバム名に%s間は進めない", (_, enter, leave) => {
    const container = renderHero("a", "b");

    enter(albumLink());
    wait(SLIDE_INTERVAL * 3);
    expect(loadingImage(container)).toBeNull();

    leave(albumLink());
    wait(SLIDE_INTERVAL);
    expect(loadingImage(container)).not.toBeNull();
  });

  it("ボタンはアルバムの一覧へ進む", () => {
    renderHero("a", "b");

    expect(
      screen.getByRole("link", { name: "アルバム一覧へ" }),
    ).toHaveAttribute("href", "/other/photograph");
  });

  it("動きを減らす設定の端末では進めない", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        ({
          matches: query.includes("prefers-reduced-motion"),
          addEventListener: () => {},
          removeEventListener: () => {},
        }) as unknown as MediaQueryList,
    );
    const container = renderHero("a", "b");

    wait(SLIDE_INTERVAL * 3);
    expect(loadingImage(container)).toBeNull();
  });

  it("写真が1枚だけなら進めず、無ければ見出しだけを出す", () => {
    const container = renderHero("a");
    wait(SLIDE_INTERVAL * 3);
    expect(loadingImage(container)).toBeNull();

    renderHero();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: /^アルバム/ })).toHaveLength(2);
  });
});
