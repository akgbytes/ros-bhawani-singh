import type { Metadata } from "next";
import Image from "next/image";

import { Hex } from "@/components/hex";

import logoHexGreen from "@/assets/svg/logo-hex-green.svg";
import logoLarge from "@/assets/svg/logo-large.svg";

export const metadata: Metadata = {
  title: "Of the People",
};

export default function OfThePeoplePage() {
  return (
    <>
      <Resources />
      <FairExchange />
      <Collaborations />
      <Momentum />
      <Join />
    </>
  );
}

/* What people bring to the Republic. Positions are Figma px inside a 1440×600 frame. */
const RESOURCES = [
  { word: "Knowledge", color: "text-ros-olive", pos: "lg:u-l-362 lg:u-t-38" },
  { word: "Community participation", color: "text-ros-purple", pos: "lg:u-l-705 lg:u-t-74" },
  { word: "Governance", color: "text-ros-clay", pos: "lg:u-l-87 lg:u-t-126" },
  { word: "Time", color: "text-black", pos: "lg:u-l-516 lg:u-t-151" },
  { word: "Character", color: "text-ros-mustard", pos: "lg:u-l-1140 lg:u-t-176" },
  { word: "Intention", color: "text-ros-pine", pos: "lg:u-l-870 lg:u-t-211" },
  { word: "Adaptability", color: "text-ros-orange", pos: "lg:u-l-177 lg:u-t-246" },
  { word: "Networks", color: "text-ros-forest", pos: "lg:u-l-614 lg:u-t-246" },
  { word: "Money / Capital", color: "text-ros-olive", pos: "lg:u-l-1053 lg:u-t-335" },
  { word: "Empathy", color: "text-black", pos: "lg:u-l-635 lg:u-t-345" },
  { word: "Skill", color: "text-black", pos: "lg:u-l-394 lg:u-t-365" },
  { word: "Courage", color: "text-ros-mustard", pos: "lg:u-l-95 lg:u-t-382" },
  { word: "Systems / Institutions", color: "text-ros-orange", pos: "lg:u-l-786 lg:u-t-434" },
  { word: "Infrastructure", color: "text-ros-purple", pos: "lg:u-l-241 lg:u-t-466" },
  { word: "Legacy thinking", color: "text-black", pos: "lg:u-l-560 lg:u-t-523" },
  { word: "Trust", color: "text-black", pos: "lg:u-l-95 lg:u-t-528" },
] as const;

function Resources() {
  return (
    <section className="bg-white">
      <h1 className="sr-only">Of the People — everything you bring has a place</h1>
      <ul className="relative mx-auto flex max-w-[1440px] flex-wrap justify-center gap-x-6 gap-y-3 px-6 py-12 lg:block lg:p-0 lg:u-h-600">
        {RESOURCES.map(({ word, color, pos }) => (
          <li
            key={word}
            className={`font-brush text-[26px] leading-[1.15] whitespace-nowrap lg:absolute lg:u-text-40 lg:u-leading-30 ${color} ${pos}`}
          >
            {word}
          </li>
        ))}
      </ul>
    </section>
  );
}

function FairExchange() {
  return (
    <section className="bg-ros-orange px-6 py-10 text-white lg:flex lg:items-center lg:px-0 lg:py-0 lg:u-h-300">
      <p className="mx-auto max-w-[1251px] text-center text-base leading-normal lg:u-text-20 lg:u-leading-30">
        A better society is not built by chance — it is built when every
        resource finds its right place, and flows consistently to where
        it&rsquo;s needed: intention, knowledge, skill, and money, each in its
        proper order and proportion. At ROS, we believe no contribution should
        go unrewarded. If you invest your money, we commit to returns better
        than any alternative in the market. If you invest your time, you gain
        value greater than what any other option offers. If you invest your
        skill or knowledge, you gain opportunity — real, compounding growth,
        not empty promise. This is the exchange we stand for: give what you
        have, in whatever form, and receive value that matches or exceeds what
        the world offers elsewhere. Because a better society isn&rsquo;t
        charity — it&rsquo;s fair exchange, done right, for every human being
        who chooses to be part of it.
      </p>
    </section>
  );
}

/* The eight ways to collaborate, arranged around the logo on desktop. */
const COLLABORATIONS = [
  {
    title: "Knowledge & Mentorship Collaboration",
    body: "for experienced individuals who want to contribute knowledge, guidance, or mentorship instead of money or time.",
    color: "text-ros-purple",
    hex: "bg-ros-purple",
    pos: "lg:u-l-444 lg:u-t-41 lg:u-w-552",
  },
  {
    title: "Institutional Collaboration",
    body: "for colleges, institutes, and organizations who want to partner for outreach, research, or shared social impact.",
    color: "text-ros-mustard",
    hex: "bg-ros-mustard",
    pos: "lg:u-l-114 lg:u-t-151 lg:u-w-437",
  },
  {
    title: "Vendor & Mandi Collaboration",
    body: "for market and mandi vendors who want a fair, organized system that gives them real value for their work.",
    color: "text-ros-olive",
    hex: "bg-ros-olive",
    pos: "lg:u-l-922 lg:u-t-151 lg:u-w-437",
  },
  {
    title: "Talent Collaboration",
    body: "for individuals looking for an opportunity to grow, contribute, and be valued for their skill.",
    color: "text-ros-orange",
    hex: "bg-ros-orange",
    pos: "lg:u-l-45 lg:u-t-261 lg:u-w-414",
  },
  {
    title: "Farmer Collaboration",
    body: "for farmers who want direct access to demand, fair pricing, and a market that doesn’t exploit them.",
    color: "text-ros-ochre",
    hex: "bg-ros-ochre",
    pos: "lg:u-l-1001 lg:u-t-261 lg:u-w-395",
  },
  {
    title: "Finance Support",
    body: "for those who want to invest money and earn better returns than Gold, Mutual Funds, FDs, or any traditional option.",
    color: "text-ros-lavender",
    hex: "bg-ros-lavender",
    pos: "lg:u-l-114 lg:u-t-371 lg:u-w-414",
  },
  {
    title: "Community Collaboration",
    body: "for everyday citizens who simply want to be part of the mission — as customers, volunteers, or advocates — and grow with it.",
    color: "text-ros-green",
    hex: "bg-ros-green",
    pos: "lg:u-l-922 lg:u-t-371 lg:u-w-444",
  },
  {
    title: "Startup Collaboration",
    body: "for founders and teams who want to bring an innovative approach to solving society’s problems alongside ROS.",
    color: "text-ros-forest",
    hex: "bg-ros-forest",
    pos: "lg:u-l-444 lg:u-t-481 lg:u-w-414",
  },
] as const;

function Collaborations() {
  return (
    <section className="bg-white">
      <div className="relative mx-auto max-w-[1440px] px-6 py-12 lg:p-0 lg:u-h-600">
        <h2 className="sr-only">Ways to collaborate</h2>

        <div className="relative mx-auto mt-16 mb-12 w-fit lg:absolute lg:m-0 lg:u-l-467 lg:u-t-253">
          <Image src={logoLarge} alt="Republic of Sabjiwala" className="h-auto w-[300px] lg:u-w-398" />
          <p className="absolute -top-[72px] right-[-4px] w-[5.5em] -rotate-3 font-brush text-[24px] leading-[0.9] tracking-[-0.01em] text-ros-tangerine lg:right-auto lg:u-l-393 lg:-u-t-75 lg:u-w-208 lg:u-text-40 lg:u-leading-36">
            For the better of us.
          </p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:contents">
          {COLLABORATIONS.map((item) => (
            <li key={item.title} className={`flex items-start gap-3 lg:absolute lg:gap-0 ${item.pos} ${item.color}`}>
              <Hex className={`aspect-[93/78] w-16 shrink-0 lg:u-w-93 ${item.hex}`} />
              <div className="lg:u-pl-13">
                <h3 className="font-display text-lg leading-[1.1] tracking-[-0.05em] uppercase lg:u-text-20 lg:u-leading-20">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-[1.33] lg:mt-0 lg:u-text-15 lg:u-leading-20">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STATS = [
  { value: "39", label: "Coordinator" },
  { value: "45", label: "Farmers" },
  { value: "63", label: "Vendors" },
  { value: "65", label: "Investors" },
  { value: "12", label: "Startups" },
  { value: "35", label: "Contributors" },
] as const;

function Momentum() {
  return (
    <section className="bg-white px-6 pt-4 pb-12 lg:px-0 lg:py-0 lg:u-h-400 lg:u-pt-60">
      <p className="mx-auto max-w-[1341px] text-center text-base leading-normal lg:u-text-20 lg:u-leading-30">
        Driven by the vegetable needs of every human being, we&rsquo;re growing
        with a 100% success rate and a 50%+ recommendation rate. We expect to
        stabilize the organization very soon, creating a visible impact on
        society. We&rsquo;re ready to reach every human being with this world
        mission — and people are already joining the vision across every kind
        of profile. We&rsquo;re expecting the next person to be you.
      </p>
      <ul className="mx-auto mt-8 grid max-w-[1440px] grid-cols-3 gap-3 md:grid-cols-6 lg:flex lg:justify-between lg:u-mt-34 lg:u-pl-10 lg:u-pr-10">
        {STATS.map((stat) => (
          <li key={stat.label} className="lg:u-w-200">
            <Hex className="relative flex aspect-[200/169] flex-col items-center justify-end bg-ros-green pb-[8%] text-white">
              <span className="font-brush text-[clamp(36px,9vw,56px)] leading-none lg:u-text-96">{stat.value}</span>
              <span className="mt-1 text-[11px] leading-[1.5] lg:u-mt-10 lg:u-text-15">{stat.label}</span>
            </Hex>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Join() {
  return (
    <section className="bg-white px-6 pt-16 pb-12 text-center lg:px-0 lg:pb-0 lg:u-h-600 lg:u-pt-77">
      <div className="relative mx-auto w-fit lg:u-pt-26">
        <Image src={logoHexGreen} alt="" aria-hidden className="h-auto w-28 lg:u-w-147" />
        <p className="absolute top-0 left-[72%] w-[7em] -rotate-[3.4deg] text-left font-brush text-lg leading-[0.9] lg:w-[9em] text-ros-green lg:u-text-32 lg:u-leading-29">
          For our shared future.
        </p>
      </div>
      <p className="mx-auto mt-6 max-w-[1012px] text-lg leading-[1.6] lg:u-mt-28 lg:u-text-24 lg:u-leading-40">
        Your friend will recommend us to you, and until then, we&rsquo;ll keep
        coming to you — investing our time, money, resources, and energy to
        reach every doorstep. We believe ROS will ultimately reach you.
      </p>
      <h2 className="mx-auto mt-6 max-w-[1226px] font-display text-2xl leading-[1.25] uppercase lg:u-mt-27 lg:u-text-32 lg:u-leading-40">
        Join the world&rsquo;s biggest movement for the growth of human life.
      </h2>
      <a
        href="#"
        className="hex-pill mx-auto mt-8 flex w-full max-w-[839px] items-center justify-center bg-ros-green font-display text-2xl text-white uppercase transition-[background-color,scale] duration-150 ease-out [--pill-h:64px] hover:bg-[#28ad61] focus-visible:bg-ros-forest focus-visible:outline-none active:scale-[0.98] lg:u-mt-32 lg:u-text-32 lg:[--pill-h:calc(100*var(--u))]"
      >
        Join the Republic
      </a>
    </section>
  );
}
