import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/svg/logo.svg";

import { ColorBar } from "./color-bar";
import { SocialIcon, SOCIALS } from "./social-icons";
import { VisitCounter } from "./visit-counter";

export function SiteFooter() {
  return (
    <footer className="bg-ros-lime">
      <ColorBar />
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-8 md:h-[150px] md:flex-row md:items-center md:justify-between md:py-0 md:pr-[65px] md:pl-[100px]">
        <Link href="/" aria-label="Republic of Sabjiwala home" className="w-fit">
          <Image src={logo} alt="Republic of Sabjiwala" className="h-auto w-[240px] md:w-[313px]" />
        </Link>

        <div className="md:w-[352px]">
          <p className="font-brush text-[20px] leading-[1.5] md:text-[24px]">Follow the movement</p>
          <ul className="mt-1 flex items-center gap-7">
            {SOCIALS.map(({ name, href }) => {
              const icon = <SocialIcon name={name} className="size-10 md:size-12" />;

              return (
                <li key={name} aria-hidden={!href || undefined}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="block transition-transform duration-150 ease-out active:scale-[0.96] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5"
                    >
                      {icon}
                    </a>
                  ) : icon}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="bg-ros-forest text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-3 px-6 py-4 text-xs leading-[1.5] lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8 lg:py-[15px] lg:pr-[65px] lg:pl-[111px]">
          <a href="mailto:info@republicofsabjiwala.com" className="w-fit underline underline-offset-2">
            info@republicofsabjiwala.com
          </a>
          <div className="lg:text-center">
            <p>© 2026 Republic of Sabjiwala. All rights reserved.</p>
            <VisitCounter />
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 whitespace-nowrap lg:justify-end">
            <li>
              <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms-of-use" className="hover:underline">Terms of Use</Link>
            </li>
            <li>
              <Link href="/cookie-policy" className="hover:underline">Cookie Policy</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
