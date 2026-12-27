import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomeHero, { type HeroPhoto } from "@/components/home/HomeHero";
import ScenarioCover from "@/components/home/ScenarioCover";
import { OTHER_COVER_ALBUM } from "@/constants/photograph";
import { TRPG_HISTORY_URL } from "@/constants/trpg";
import { albums } from "@/data/photograph/albums";
import scenarios from "@/data/scenario/scenario-list";
import {
  albumCover,
  photoSrcSet,
  photoUrl,
  sortAlbums,
} from "@/utils/photograph-utils";

/** 表紙を並べるシナリオの数。scenario-list.ts の先頭から取る */
const SCENARIO_COVER_COUNT = 4;

// `/other` の表紙と同じアルバムから始め、残りは撮影日の新しい順に続ける
const sortedAlbums = sortAlbums(albums);
const heroPhotos: HeroPhoto[] = [
  ...sortedAlbums.filter(({ slug }) => slug === OTHER_COVER_ALBUM),
  ...sortedAlbums.filter(({ slug }) => slug !== OTHER_COVER_ALBUM),
].map((album) => {
  const cover = albumCover(album);
  return {
    slug: album.slug,
    title: album.title,
    src: photoUrl(cover.key, 1280),
    srcSet: photoSrcSet(cover),
  };
});

const scenarioEntries = Object.entries(scenarios);

type LinkItem = { label: string; href: string; external?: boolean };

const linkGroups: { title: string; links: LinkItem[] }[] = [
  {
    title: "Tools",
    links: [
      { label: "CCFOLIA Log Grep", href: "/trpg/ccfolia-grep" },
      { label: "CoC Character Chart Card", href: "/trpg/charaeno-chart" },
      { label: "Connection Table", href: "/trpg/connection-table" },
    ],
  },
  {
    title: "Library",
    links: [
      { label: "Replay", href: "/trpg/replay" },
      {
        label: "TRPG History(Notion)",
        href: TRPG_HISTORY_URL,
        external: true,
      },
    ],
  },
  {
    title: "Other",
    links: [
      {
        label: "Photograph",
        href: "/other/photograph",
      },
      { label: "Movie", href: "/other/movie" },
    ],
  },
];

export default function HomePage() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      <Header overlay />
      <main>
        <HomeHero photos={heroPhotos} />
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-12">
          <section aria-labelledby="home-scenario">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h2
                id="home-scenario"
                className="text-2xl font-extrabold text-gray-950 dark:text-white"
              >
                Scenario
              </h2>
              <Link
                href="/trpg/scenario"
                className="text-sm underline underline-offset-4 hover:decoration-2"
              >
                {scenarioEntries.length}本すべて見る
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-4">
              {scenarioEntries
                .slice(0, SCENARIO_COVER_COUNT)
                .map(([id, { title, system }]) => (
                  <li key={id}>
                    <ScenarioCover id={id} title={title} system={system} />
                  </li>
                ))}
            </ul>
          </section>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {linkGroups.map(({ title, links }) => (
              <section key={title}>
                <h2 className="mb-2 text-lg font-bold text-gray-950 dark:text-white">
                  {title}
                </h2>
                <ul className="divide-y divide-zinc-300 border-t border-zinc-300 dark:divide-slate-700 dark:border-slate-700">
                  {links.map(({ label, href, external }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        rel={external ? "noopener noreferrer" : undefined}
                        target={external ? "_blank" : undefined}
                        className="block py-2.5 underline-offset-4 hover:underline"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </main>
      <div className="pb-10">
        <Footer />
      </div>
    </div>
  );
}
