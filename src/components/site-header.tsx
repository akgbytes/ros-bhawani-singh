"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ColorBar } from "./color-bar";

const TABS = [
  { href: "/", label: "For the people", activeLabel: "For the (people/world)", color: "var(--color-ros-green)" },
  { href: "/by-the-people", label: "By the people", activeLabel: "By the (people/world)", color: "var(--color-ros-purple)" },
  { href: "/of-the-people", label: "Of the people", activeLabel: "Of the (people/world)", color: "var(--color-ros-orange)" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const activeIndex = TABS.findIndex((tab) => tab.href === pathname);
  const active = TABS[activeIndex];

  return (
    <header className="sticky top-0 z-40 bg-white">
      <nav aria-label="Sections" className="relative mx-auto grid h-16 max-w-[1341px] grid-cols-3 md:h-[95px]">
        {/* Brush stroke behind the active tab. One element that slides between columns. */}
        {active && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 flex w-1/3 items-center justify-center transition-transform duration-[250ms] ease-in-out motion-reduce:transition-none"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          >
            <span
              className="brush-mask block aspect-[393/71] w-[96%] max-w-[393px] transition-[background-color] duration-[250ms] ease-in-out"
              style={{ backgroundColor: active.color }}
            />
          </span>
        )}

        {TABS.map((tab, i) => {
          const isActive = i === activeIndex;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex items-center justify-center px-1 text-center font-brush text-[12px] leading-tight transition-[color,opacity] duration-150 ease-out focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-black sm:text-sm md:text-[20px] md:leading-[1.5] ${
                isActive ? "text-white delay-150 motion-reduce:delay-0" : "text-black hover:opacity-70"
              }`}
            >
              <span className="md:hidden">{tab.label}</span>
              <span className="hidden md:inline">{isActive ? tab.activeLabel : tab.label}</span>
            </Link>
          );
        })}
      </nav>
      <ColorBar />
    </header>
  );
}
