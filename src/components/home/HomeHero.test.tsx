import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomeHero from "./HomeHero";

const photo = (slug: string) => ({
  slug,
  title: `アルバム${slug}`,
  src: `https://example.com/${slug}.webp`,
  srcSet: "",
});

const nextButton = () => screen.getByRole("button", { name: "次の写真" });
const loadingImage = (container: HTMLElement) => {
  const image = container.querySelector("img.opacity-0");
  if (!image) throw new Error("読み込み中の写真が無い");
  return image;
};

describe("HomeHero", () => {
  it("次の写真を読み込み終えるまで、今の写真の題名のままにする", () => {
    const { container } = render(
      <HomeHero photos={[photo("a"), photo("b"), photo("c")]} />,
    );

    fireEvent.click(nextButton());
    // 読み込み中に続けて押しても、1枚だけ進む
    fireEvent.click(nextButton());
    expect(screen.getByRole("link", { name: "アルバムa" })).toBeInTheDocument();

    fireEvent.load(loadingImage(container));
    expect(screen.getByRole("link", { name: "アルバムb" })).toBeInTheDocument();
  });

  it("最後の写真の次は最初に戻る", () => {
    const { container } = render(
      <HomeHero photos={[photo("a"), photo("b")]} />,
    );

    for (const title of ["アルバムb", "アルバムa"]) {
      fireEvent.click(nextButton());
      fireEvent.load(loadingImage(container));
      expect(screen.getByRole("link", { name: title })).toBeInTheDocument();
    }
  });

  it("写真の読み込みに失敗しても、次へ進める", () => {
    const { container } = render(
      <HomeHero photos={[photo("a"), photo("b")]} />,
    );

    fireEvent.click(nextButton());
    fireEvent.error(loadingImage(container));

    expect(screen.getByRole("link", { name: "アルバムb" })).toBeInTheDocument();
  });

  it("写真が1枚だけなら「次の写真」を出さず、無ければ見出しだけを出す", () => {
    const { rerender } = render(<HomeHero photos={[photo("a")]} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();

    rerender(<HomeHero photos={[]} />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
