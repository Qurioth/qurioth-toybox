import clsx from "clsx";
import Link from "next/link";
import EntranceSection from "@/components/entrance/EntranceSection";
import VideoLink from "@/components/entrance/VideoLink";
import Template from "@/components/Template";
import { albums } from "@/data/photograph/albums";
import { movieVideos } from "@/data/youtube/movie/movie-videos";
import { sortMoviesByShotAt } from "@/utils/movie-utils";
import { albumCover, photoUrl, sortAlbums } from "@/utils/photograph-utils";

/** 大きい1枚と、その横の2×2枚 */
const ALBUM_COUNT = 5;
const MOVIE_COUNT = 3;

export default function OtherPage() {
  return (
    <Template>
      <div className="flex w-full max-w-6xl flex-col gap-12">
        <EntranceSection
          id="other-photograph"
          title="Photograph"
          more={{ href: "/other/photograph", label: "アルバムをすべて見る" }}
        >
          <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {sortAlbums(albums)
              .slice(0, ALBUM_COUNT)
              .map((album, index) => (
                <li
                  key={album.slug}
                  className={clsx(index === 0 && "col-span-2 lg:row-span-2")}
                >
                  <Link
                    href={`/other/photograph/${album.slug}`}
                    className="group relative block aspect-[4/3] h-full w-full overflow-hidden rounded-lg bg-zinc-200 text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 dark:bg-slate-800"
                  >
                    {/* biome-ignore lint/performance/noImgElement: Worker から配信する WebP を、取り込み時に決めた幅のまま出す */}
                    <img
                      src={photoUrl(
                        albumCover(album).key,
                        index === 0 ? 1280 : 640,
                      )}
                      alt=""
                      decoding="async"
                      className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <div
                      className={clsx(
                        "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent",
                        index === 0 ? "p-4 pt-16 sm:p-6 sm:pt-20" : "p-3 pt-10",
                      )}
                    >
                      <h3
                        className={clsx(
                          "font-bold",
                          index === 0
                            ? "text-xl sm:text-3xl"
                            : "text-sm sm:text-base",
                        )}
                      >
                        {album.title}
                      </h3>
                      <p className="text-xs sm:text-sm">{album.date}</p>
                    </div>
                  </Link>
                </li>
              ))}
          </ul>
        </EntranceSection>

        <EntranceSection
          id="other-movie"
          title="Movie"
          more={{ href: "/other/movie", label: "動画をすべて見る" }}
        >
          <ul className="grid gap-4 sm:grid-cols-3">
            {sortMoviesByShotAt(movieVideos)
              .slice(0, MOVIE_COUNT)
              .map(({ videoId, title, location, shotAt }) => (
                <li key={videoId}>
                  <VideoLink
                    href={`https://www.youtube.com/watch?v=${videoId}`}
                    thumbnailId={videoId}
                    title={title}
                  >
                    {[location, shotAt].filter(Boolean).join("・")}
                  </VideoLink>
                </li>
              ))}
          </ul>
        </EntranceSection>
      </div>
    </Template>
  );
}
