"use client";

import clsx from "clsx";
import Link from "next/link";
import Image from "next/image";
import { useDarkMode } from "@/contexts/dark-mode-context";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const siteTitle = "Qurioth's Toybox";

const navigation = [
  { name: "HOME", href: "/" },
  { name: "TRPG", href: "/trpg" },
  { name: "OTHER", href: "/other" },
];

// isDarkMode はハイドレーション後まで確定しないため、テーマごとの出し分けは
// 両方を描画して CSS で切り替える(state で選ぶと一瞬ライト用が見える)。
// onDark は、テーマにかかわらず暗い背景(写真)の上に置くとき。
const Logo = ({ onDark = false }: { onDark?: boolean }) => (
  <>
    <Image
      src="/favicon-light.png"
      alt=""
      width={28}
      height={28}
      className={clsx("h-7 w-7 shrink-0 dark:hidden", onDark && "hidden")}
      priority
    />
    <Image
      src="/favicon-dark.png"
      alt=""
      width={28}
      height={28}
      className={clsx("h-7 w-7 shrink-0 dark:block", !onDark && "hidden")}
      priority
    />
  </>
);

const ThemeIcon = () => (
  <>
    <Moon size={20} className="dark:hidden" />
    <Sun size={20} className="hidden dark:block" />
  </>
);

type HeaderProps = {
  /**
   * 写真の上に重ねるページ(トップ)で指定する。スクロールするまで背景を透明にし、
   * テーマにかかわらず文字を白にする。
   */
  overlay?: boolean;
};

const Header = ({ overlay = false }: HeaderProps) => {
  const { toggleDarkMode } = useDarkMode();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const transparent = overlay && !scrolled;

  useEffect(() => {
    if (!overlay) return;

    const updateScrolled = () => setScrolled(window.scrollY > 0);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });

    return () => window.removeEventListener("scroll", updateScrolled);
  }, [overlay]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50",
        transparent
          ? "text-white"
          : "bg-zinc-100/90 backdrop-blur dark:bg-slate-900/90",
      )}
    >
      <nav
        aria-label="Global"
        className="flex items-center justify-between p-6 lg:px-8"
      >
        <div className="flex min-w-0 lg:flex-1">
          <h1
            className={clsx(
              "min-w-0 text-base font-bold leading-6 lg:text-xl",
              !transparent && "text-gray-900 dark:text-white",
            )}
          >
            <Link href="/" className="flex min-w-0 items-center gap-2">
              <Logo onDark={transparent} />
              <span className="block truncate">{siteTitle}</span>
            </Link>
          </h1>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className={clsx(
              "-m-2.5 inline-flex items-center justify-center rounded-md p-2.5",
              !transparent && "text-gray-700 dark:text-gray-200",
            )}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-12">
          <nav>
            <ul className="flex space-x-4">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:underline">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <button
            type="button"
            onClick={toggleDarkMode}
            className={clsx(
              "inline-flex h-10 w-10 items-center justify-center rounded-full",
              transparent
                ? "bg-slate-950/60"
                : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200",
            )}
            aria-label="Toggle dark mode"
          >
            <ThemeIcon />
          </button>
        </div>
      </nav>
      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="lg:hidden"
      >
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-200 px-6 py-6 dark:bg-gray-700 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-1.5 flex min-w-0 items-center gap-2 p-1.5 text-lg font-bold leading-6 text-gray-900 dark:text-white"
            >
              <Logo />
              <span className="block truncate">{siteTitle}</span>
            </Link>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={toggleDarkMode}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-gray-700 hover:bg-gray-300 dark:text-gray-200 dark:hover:bg-gray-600"
                aria-label="Toggle dark mode"
              >
                <ThemeIcon />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-700 hover:bg-gray-300 dark:text-gray-200 dark:hover:bg-gray-600"
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon aria-hidden="true" className="h-6 w-6" />
              </button>
            </div>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 hover:underline"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
};

export default Header;
