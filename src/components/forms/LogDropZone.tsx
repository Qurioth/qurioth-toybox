import { FileUp } from "lucide-react";
import { type DragEvent, useState } from "react";
import { cn } from "@/utils/class-utils";

type Props = {
  label: string;
  /** 読み込み済みのファイル名。あるときは「別のファイルに替える」ための細い枠になる */
  fileName?: string;
  onSelectFile: (file: File) => void;
};

/** ファイルを選ぶ枠。クリックで選ぶほか、枠にファイルを落としても読み込める */
const LogDropZone = ({ label, fileName, onSelectFile }: Props) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      onSelectFile(file);
    }
  };

  return (
    <label
      // 既定の動作を止めないと、落としたファイルをブラウザが開いてページから離れてしまう
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={cn(
        "flex w-full cursor-pointer items-center rounded-xl border-2 border-dashed border-zinc-300 text-zinc-700 transition-colors focus-within:ring-2 focus-within:ring-emerald-500 hover:border-emerald-600 hover:bg-emerald-600/5 dark:border-slate-600 dark:text-zinc-200 dark:hover:border-emerald-400",
        fileName
          ? "justify-between gap-4 px-4 py-3"
          : "min-h-56 flex-col justify-center gap-3 p-6 text-center",
        isDragging &&
          "border-emerald-600 bg-emerald-600/10 dark:border-emerald-400",
      )}
    >
      <input
        type="file"
        aria-label={label}
        className="sr-only"
        // 同じファイルを選び直しても change が起きるように、選ぶ前に空へ戻す
        onClick={(event) => {
          event.currentTarget.value = "";
        }}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) {
            onSelectFile(file);
          }
        }}
      />
      {fileName ? (
        <>
          <span className="min-w-0 truncate text-sm font-semibold">
            {fileName}
          </span>
          <span className="shrink-0 text-sm text-emerald-700 dark:text-emerald-300">
            別のログを選ぶ
          </span>
        </>
      ) : (
        <>
          <FileUp
            aria-hidden="true"
            className="size-9 text-emerald-700 dark:text-emerald-300"
          />
          <span className="font-semibold">
            ログのファイルをここに落とすか、押して選ぶ
          </span>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            CCFOLIA から書き出した HTML か
            JSON。ファイルはこのブラウザの中だけで読みます。
          </span>
        </>
      )}
    </label>
  );
};

export default LogDropZone;
