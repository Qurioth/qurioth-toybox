import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DarkModeProvider } from "@/contexts/dark-mode-context";
import SampleCharacterPage from "./page";

vi.mock("@/components/recharts/CharacteristicsRadarChart", () => ({
  default: () => null,
}));

const searchParams = vi.hoisted(() => ({ current: "" }));
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(searchParams.current),
}));

afterEach(() => {
  searchParams.current = "";
});

describe("SampleCharacterPage", () => {
  it("立ち絵を選ぶと、カードがそのキャラクターに変わる", async () => {
    const user = userEvent.setup();
    render(
      <DarkModeProvider>
        <SampleCharacterPage />
      </DarkModeProvider>,
    );

    // 選んだ人の名前は、タイルとカードの2箇所に出る
    expect(screen.getAllByText("葉室 道陽")).toHaveLength(2);
    expect(screen.getAllByText("大和 晶")).toHaveLength(1);

    // カード全体も裏返すボタンなので、選択の状態を持つタイルに絞る
    await user.click(
      screen.getByRole("button", { name: /^大和 晶/, pressed: false }),
    );

    expect(screen.getAllByText("葉室 道陽")).toHaveLength(1);
    expect(screen.getAllByText("大和 晶")).toHaveLength(2);
    expect(
      screen.getByRole("button", { name: /^大和 晶/, pressed: true }),
    ).toBeInTheDocument();
  });

  it("URL で指定した人を選んだ状態で開く", () => {
    searchParams.current = "id=kawasaki-sora";
    render(
      <DarkModeProvider>
        <SampleCharacterPage />
      </DarkModeProvider>,
    );

    expect(screen.getAllByText("川崎 空")).toHaveLength(2);
  });
});
