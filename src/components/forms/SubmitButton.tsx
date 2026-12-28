import { cn } from "@/utils/class-utils";
import type { ComponentProps } from "react";

/**
 * フォームの実行ボタン。
 * 幅など呼び出し側で変えたいものは className で渡す(tailwind-merge で後勝ちになる)。
 */
const SubmitButton = ({ className, ...props }: ComponentProps<"button">) => (
  <button
    type="submit"
    className={cn(
      "rounded-lg bg-foreground px-5 py-2.5 text-center text-sm font-medium text-background transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 disabled:opacity-60",
      className,
    )}
    {...props}
  />
);

export default SubmitButton;
