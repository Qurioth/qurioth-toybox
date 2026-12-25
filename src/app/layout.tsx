import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { DarkModeProvider } from "@/contexts/dark-mode-context";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Qurioth's Toybox",
    default: "Qurioth's Toybox",
  },
  description:
    "In [Qurioth's Toybox], Qurioth freely publishes and creates tools and scenarios related to Table Talk RPGs. If you have time to translate this English text, it would be more useful to study for one of the qualifications!",
  icons: {
    icon: [
      {
        url: "/favicon-light.png",
        media: "(prefers-color-scheme: light)",
        type: "image/png",
      },
      {
        url: "/favicon-dark.png",
        media: "(prefers-color-scheme: dark)",
        type: "image/png",
      },
    ],
  },
};

// 描画前に <html> へ dark クラスを付け、ライトモードが一瞬見えるのを防ぐ。
// React の描画を待つと間に合わないため、インラインスクリプトで実行する。
// "darkMode" は DarkModeProvider が保存するキー。未保存なら端末の設定に従う。
const darkModeScript = `(function () {
  var stored = null;
  try { stored = localStorage.getItem("darkMode"); } catch (e) {}
  var isDark = stored === null
    ? matchMedia("(prefers-color-scheme: dark)").matches
    : stored === "true";
  document.documentElement.classList.toggle("dark", isDark);
})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // dark クラスはスクリプトが付けるため、サーバーの HTML との差を許容する
    <html lang="ja" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: 固定の文字列だけを渡しており、外部の入力は混ざらない */}
        <script dangerouslySetInnerHTML={{ __html: darkModeScript }} />
      </head>
      <body
        id="qurioths-toybox"
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-100 dark:bg-slate-900`}
      >
        <DarkModeProvider>{children}</DarkModeProvider>
      </body>
    </html>
  );
}
