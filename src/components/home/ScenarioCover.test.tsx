import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { supportsWebGl2 } from "@/utils/webgl-utils";
import ScenarioCover from "./ScenarioCover";
import {
  DEFAULT_COVER_PATTERN,
  getCoverPattern,
} from "./scenario-cover-patterns";

vi.mock("@/utils/webgl-utils", () => ({ supportsWebGl2: vi.fn(() => false) }));
// jsdom は WebGL を描けないため、渡された指定だけを確かめる
vi.mock("./CoverPatternCanvas", () => ({
  default: ({
    pattern,
    animated,
  }: {
    pattern: { colorBack: string };
    animated: boolean;
  }) => (
    <div
      data-testid="pattern"
      data-color={pattern.colorBack}
      data-animated={animated}
    />
  ),
}));

const renderCover = (id: string, title = "霧を踏む音") =>
  render(
    <ScenarioCover id={id} title={title} system="クトゥルフ神話TRPG 7版" />,
  );

/** 表紙が画面内にあるかどうかを決める(jsdom は交差を判定できない) */
const stubIntersection = (isIntersecting: boolean) =>
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private callback: (entries: unknown[]) => void) {}
      observe() {
        this.callback([{ isIntersecting }]);
      }
      unobserve() {}
      disconnect() {}
    },
  );

beforeEach(() => {
  stubIntersection(true);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.mocked(supportsWebGl2).mockReturnValue(false);
  vi.restoreAllMocks();
});

describe("ScenarioCover", () => {
  it("模様を描けない環境でも、地の色と題名・リンクを出す", () => {
    renderCover("GodIsInTheTv");

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/trpg/scenario/GodIsInTheTv");
    expect(link).toHaveTextContent("霧を踏む音");
    expect(link.querySelector("[style*='background-color']")).toHaveStyle({
      backgroundColor: getCoverPattern("GodIsInTheTv").colorBack,
    });
    expect(screen.queryByTestId("pattern")).not.toBeInTheDocument();
  });

  it("画面から離れている間は模様を描かない", () => {
    vi.mocked(supportsWebGl2).mockReturnValue(true);
    stubIntersection(false);
    renderCover("GodIsInTheTv");

    expect(screen.queryByTestId("pattern")).not.toBeInTheDocument();
  });

  it("専用の模様が無いシナリオは共通の模様にする", async () => {
    vi.mocked(supportsWebGl2).mockReturnValue(true);
    renderCover("模様を登録していないシナリオ");

    expect(await screen.findByTestId("pattern")).toHaveAttribute(
      "data-color",
      DEFAULT_COVER_PATTERN.colorBack,
    );
  });

  it("カーソルやフォーカスが乗った間だけ模様を動かす", async () => {
    vi.mocked(supportsWebGl2).mockReturnValue(true);
    renderCover("GodIsInTheTv");
    const pattern = await screen.findByTestId("pattern");
    const link = screen.getByRole("link");
    expect(pattern).toHaveAttribute("data-animated", "false");

    fireEvent.pointerEnter(link);
    expect(pattern).toHaveAttribute("data-animated", "true");
    fireEvent.pointerLeave(link);
    expect(pattern).toHaveAttribute("data-animated", "false");

    fireEvent.focus(link);
    expect(pattern).toHaveAttribute("data-animated", "true");
  });

  it("動きを減らす設定の端末では模様を動かさない", async () => {
    vi.mocked(supportsWebGl2).mockReturnValue(true);
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        ({
          matches: query.includes("prefers-reduced-motion"),
          addEventListener: () => {},
          removeEventListener: () => {},
        }) as unknown as MediaQueryList,
    );
    renderCover("GodIsInTheTv");

    fireEvent.pointerEnter(screen.getByRole("link"));
    expect(await screen.findByTestId("pattern")).toHaveAttribute(
      "data-animated",
      "false",
    );
  });

  it("日本語を含む題名だけ縦書きにする", () => {
    renderCover("a", "霧を踏む音");
    renderCover("b", "Silent Journey");

    const [japanese, english] = screen.getAllByRole("heading", { level: 3 });
    expect(japanese.className).toContain("vertical-rl");
    expect(english.className).not.toContain("vertical-rl");
  });
});
