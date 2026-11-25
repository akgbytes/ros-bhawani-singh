import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/svg/logo.svg";

import { ColorBar } from "./color-bar";
import { SocialIcon, SOCIALS } from "./social-icons";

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
            {SOCIALS.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  aria-label={social.name}
                  className="block transition-transform duration-150 ease-out active:scale-[0.96] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5"
                >
                  <SocialIcon name={social.name} className="size-10 md:size-12" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-ros-forest text-white">
        <div className="mx-auto grid max-w-[1440px] gap-3 px-6 py-4 text-xs leading-[1.5] whitespace-nowrap lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8 lg:py-[15px] lg:pr-[65px] lg:pl-[111px]">
          <a href="mailto:info@republicofsabjiwala.com" className="w-fit underline underline-offset-2">
            info@republicofsabjiwala.com
          </a>
          <p className="lg:text-center">© 2026 Republic of Sabjiwala. All rights reserved.</p>
          <ul className="flex gap-6 lg:justify-end">
            <li>
              <a href="#" className="hover:underline">Privacy Policy</a>
            </li>
            <li>
              <a href="#" className="hover:underline">Terms of Use</a>
            </li>
            <li>
              <a href="#" className="hover:underline">Cookie Policy</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
