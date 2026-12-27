import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ScenarioHero from "./ScenarioHero";

describe("ScenarioHero", () => {
  it("タイトルと登録情報を出す", () => {
    render(
      <ScenarioHero
        id="Sample"
        scenario={{
          title: "サンプル",
          system: "クトゥルフ神話TRPG 7版",
          players: { min: 3, max: 3 },
          playTimeHours: { min: 5, max: 6 },
        }}
      />,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "サンプル" }),
    ).toBeInTheDocument();
    expect(screen.getByText("クトゥルフ神話TRPG 7版")).toBeInTheDocument();
    expect(screen.getByText("3人")).toBeInTheDocument();
    expect(screen.getByText(/5～6\s*時間程度/)).toBeInTheDocument();
  });
});
