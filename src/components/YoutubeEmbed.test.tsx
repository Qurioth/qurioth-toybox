import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import YouTubeEmbed from "./YoutubeEmbed";

describe("YouTubeEmbed", () => {
  it("押すまではサムネイルだけを出し、プレーヤーを読み込まない", () => {
    const { container } = render(
      <YouTubeEmbed title="動画" videoId="v1" thumbnailId="v1" />,
    );

    expect(container.querySelector("iframe")).not.toBeInTheDocument();
    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "https://i.ytimg.com/vi/v1/hqdefault.jpg",
    );
    expect(screen.queryByText("再生リスト")).not.toBeInTheDocument();
  });

  it("押すとプレーヤーに変わって再生が始まり、操作先もプレーヤーに移る", async () => {
    const user = userEvent.setup();
    render(<YouTubeEmbed title="動画" videoId="v1" thumbnailId="v1" />);

    await user.click(screen.getByRole("button", { name: "動画を再生" }));

    const player = screen.getByTitle("動画");
    expect(player).toHaveAttribute(
      "src",
      "https://www.youtube.com/embed/v1?autoplay=1",
    );
    expect(player).toHaveFocus();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("再生リストはその印を出し、サムネイルの指定が無くても再生できる", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <YouTubeEmbed title="リスト" playlistId="p1" />,
    );
    expect(screen.getByText("再生リスト")).toBeInTheDocument();
    expect(container.querySelector("img")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "リストを再生" }));

    expect(screen.getByTitle("リスト")).toHaveAttribute(
      "src",
      "https://www.youtube.com/embed/videoseries?list=p1&autoplay=1",
    );
  });

  it("再生中に描き直されても、ほかの入力欄から操作先を奪わない", async () => {
    const user = userEvent.setup();
    const view = (
      <>
        <input aria-label="検索" />
        <YouTubeEmbed title="動画" videoId="v1" thumbnailId="v1" />
      </>
    );
    const { rerender } = render(view);
    await user.click(screen.getByRole("button", { name: "動画を再生" }));
    await user.click(screen.getByLabelText("検索"));

    rerender(
      <>
        <input aria-label="検索" />
        <YouTubeEmbed title="動画" videoId="v1" thumbnailId="v1" />
      </>,
    );

    expect(screen.getByLabelText("検索")).toHaveFocus();
  });
});
