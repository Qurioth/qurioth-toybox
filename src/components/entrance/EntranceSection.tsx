import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  /** 見出しの右に出す、一覧へのリンク */
  more?: { href: string; label: string };
  children: ReactNode;
};

/** 入口のページ(`/trpg`・`/other`)の区分。見出しと、一覧へのリンクを出す */
const EntranceSection = ({ id, title, more, children }: Props) => (
  <section aria-labelledby={id}>
    <div className="mb-4 flex items-baseline justify-between gap-4">
      <h2
        id={id}
        className="text-2xl font-extrabold text-gray-950 dark:text-white sm:text-3xl"
      >
        {title}
      </h2>
      {more && (
        <Link
          href={more.href}
          className="text-sm underline underline-offset-4 hover:decoration-2"
        >
          {more.label}
        </Link>
      )}
    </div>
    {children}
  </section>
);

export default EntranceSection;
