import { FileUp } from "lucide-react";
import { type DragEvent, useState } from "react";
import { cn } from "@/utils/class-utils";

type Props = {
  label: string;
  /** 枠の中に出す、選べるファイルの説明。省くと1行の細い枠になる */
  hint?: string;
  /** 読み込み済みのファイル名。あるときは「別のファイルに替える」ための細い枠になる */
  fileName?: string;
  onSelectFile: (file: File) => void;
  className?: string;
};

/** ファイルを選ぶ枠。クリックで選ぶほか、枠にファイルを落としても読み込める */
const FileDropZone = ({
  label,
  hint,
  fileName,
  onSelectFile,
  className,
}: Props) => {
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
        "flex w-full cursor-pointer items-center rounded-xl border-2 border-dashed border-zinc-300 text-zinc-700 transition-colors focus-within:ring-2 focus-within:ring-sky-400 hover:border-zinc-500 dark:border-slate-600 dark:hover:border-slate-400 dark:text-zinc-200",
        fileName && "justify-between gap-4 px-4 py-3",
        !fileName &&
          (hint
            ? "min-h-56 flex-col justify-center gap-3 p-6 text-center"
            : "justify-center gap-2 px-3 text-sm"),
        isDragging && "border-sky-500 bg-sky-500/10 dark:border-sky-400",
        className,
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
          <span className="shrink-0 text-sm underline underline-offset-4">
            別のファイルを選ぶ
          </span>
        </>
      ) : (
        <>
          <FileUp
            aria-hidden="true"
            className={cn(
              "shrink-0 text-zinc-500 dark:text-zinc-400",
              hint ? "size-9" : "size-5",
            )}
          />
          <span className="font-semibold">
            ファイルをここに落とすか、押して選ぶ
          </span>
          {hint && (
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              {hint}
            </span>
          )}
        </>
      )}
    </label>
  );
};

export default FileDropZone;
