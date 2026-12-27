import { Check, Copy } from "lucide-react";
import { type ReactNode, useState } from "react";
import { cn } from "@/utils/class-utils";

const CopyTextBox = (props: {
  title: string;
  /** 見出しの横に置く補足(InfoTooltip など) */
  titleAside?: ReactNode;
  textList: string[];
  /** 行の内容に応じた色分け。コピーされる文面には影響しない */
  getLineClassName?: (text: string) => string | undefined;
  /** 欄の高さ。中身があふれた分は、見出しを残してスクロールする */
  className?: string;
  /** コピーされない補足。文面の下に続けて出す */
  children?: ReactNode;
}) => {
  const { title, titleAside, textList, getLineClassName, className, children } =
    props;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textList.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // 2秒後にリセット
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const Icon = copied ? Check : Copy;

  return (
    <div
      className={cn(
        "flex w-full flex-col rounded-xl border border-zinc-200 bg-white dark:border-slate-700 dark:bg-slate-950",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-zinc-200 py-2 pl-4 pr-2 dark:border-slate-700">
        <h2 className="flex items-center gap-1.5 whitespace-nowrap font-semibold text-zinc-900 dark:text-white">
          {title}
          {titleAside}
        </h2>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`${title}をコピー`}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-600/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-300"
        >
          <Icon aria-hidden="true" className="size-4" />
          <span aria-live="polite">{copied ? "コピーしました" : "コピー"}</span>
        </button>
      </div>
      <div className="min-h-0 flex-1 space-y-1 overflow-y-auto overflow-x-hidden p-4 text-zinc-800 scrollbar-thin dark:text-zinc-200">
        {textList.map((text, index) => (
          <p
            // biome-ignore lint/suspicious/noArrayIndexKey: lines may repeat, no natural id
            key={`text-${index}`}
            className={cn(
              "whitespace-pre-wrap break-words text-sm leading-6",
              getLineClassName?.(text),
            )}
          >
            {text}
          </p>
        ))}
        {children}
      </div>
    </div>
  );
};

export default CopyTextBox;
