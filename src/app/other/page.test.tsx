import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DarkModeProvider } from "@/contexts/dark-mode-context";
import { albums } from "@/data/photograph/albums";
import { movieVideos } from "@/data/youtube/movie/movie-videos";
import { sortMoviesByShotAt } from "@/utils/movie-utils";
import { albumCover, photoUrl, sortAlbums } from "@/utils/photograph-utils";
import OtherPage from "./page";

const renderPage = () =>
  render(
    <DarkModeProvider>
      <OtherPage />
    </DarkModeProvider>,
  );

/** 区分に並ぶ項目の、題名・リンク先・画像 */
const items = (region: string) =>
  within(screen.getByRole("region", { name: region }))
    .getAllByRole("listitem")
    .map((item) => ({
      title: within(item).getByRole("heading", { level: 3 }).textContent,
      href: within(item).getByRole("link").getAttribute("href"),
      image: item.querySelector("img")?.getAttribute("src"),
    }));

describe("OtherPage", () => {
  it("撮影日の新しいアルバム5つを、最新の1つだけ大きい画像で並べる", () => {
    renderPage();

    expect(items("Photograph")).toEqual(
      sortAlbums(albums)
        .slice(0, 5)
        .map((album, index) => ({
          title: album.title,
          href: `/other/photograph/${album.slug}`,
          image: photoUrl(albumCover(album).key, index === 0 ? 1280 : 640),
        })),
    );
  });

  it("撮影日の新しい動画3本を、YouTube へのリンクで並べる", () => {
    renderPage();

    expect(items("Movie")).toEqual(
      sortMoviesByShotAt(movieVideos)
        .slice(0, 3)
        .map(({ videoId, title }) => ({
          title,
          href: `https://www.youtube.com/watch?v=${videoId}`,
          image: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        })),
    );
  });

  it("各一覧へリンクする", () => {
    renderPage();

    for (const [name, href] of [
      ["アルバムをすべて見る", "/other/photograph"],
      ["動画をすべて見る", "/other/movie"],
    ]) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });
});
