import type { ReactNode } from "react";

/**
 * 専用ページの概要。タイトルと登録情報は詳細画面の冒頭(ScenarioHero)に出るので、
 * ここではリード(舞台・前提)だけを子要素で受け取る
 */
const ScenarioOverview = ({
  subtitle,
  children,
}: {
  subtitle?: string;
  children?: ReactNode;
}) => (
  <div className="not-prose mb-6 flex flex-col gap-4 rounded-lg border border-[--scenario-border] bg-[--scenario-surface] p-5 shadow-sm dark:border-[--scenario-border-dark] dark:bg-[--scenario-surface-dark]">
    {subtitle && (
      <p className="text-sm italic text-zinc-500 dark:text-slate-400">
        {subtitle}
      </p>
    )}
    {children && (
      <div className="prose dark:prose-dark max-w-none">{children}</div>
    )}
  </div>
);

export default ScenarioOverview;
