import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LegacyScenarioBody from "./LegacyScenarioBody";

describe("LegacyScenarioBody", () => {
  it("見出しや表を整形して表示し、題名は冒頭に任せて出さない", () => {
    render(
      <LegacyScenarioBody
        markdown={
          "# タイトル\n\n## 章\n\n| 項目 | 値 |\n| -- | -- |\n| STR | 55 |\n"
        }
      />,
    );

    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "章" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "STR" })).toBeInTheDocument();
  });

  it("本文がなくても壊れない", () => {
    const { container } = render(<LegacyScenarioBody />);
    expect(container).toBeEmptyDOMElement();
  });
});
