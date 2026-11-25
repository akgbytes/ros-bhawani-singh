import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { Bracket } from "@/components/bracket";
import { Hex } from "@/components/hex";

import farmers from "@/assets/by/farmers.webp";
import mandiVendors from "@/assets/by/mandi-vendors.webp";
import marketVendors from "@/assets/by/market-vendors.webp";
import oneRepublic from "@/assets/by/one-republic.webp";
import stripBottom1 from "@/assets/by/strip-bottom-1.webp";
import stripBottom2 from "@/assets/by/strip-bottom-2.webp";
import stripBottom3 from "@/assets/by/strip-bottom-3.webp";
import stripBottom4 from "@/assets/by/strip-bottom-4.webp";
import stripBottom5 from "@/assets/by/strip-bottom-5.webp";
import stripBottom6 from "@/assets/by/strip-bottom-6.webp";
import stripBottom7 from "@/assets/by/strip-bottom-7.webp";
import stripTop1 from "@/assets/by/strip-top-1.webp";
import stripTop2 from "@/assets/by/strip-top-2.webp";
import stripTop3 from "@/assets/by/strip-top-3.webp";
import stripTop4 from "@/assets/by/strip-top-4.webp";
import stripTop5 from "@/assets/by/strip-top-5.webp";
import stripTop6 from "@/assets/by/strip-top-6.webp";
import stripTop7 from "@/assets/by/strip-top-7.webp";
import scribble from "@/assets/svg/scribble-responsibility.svg";
import tornPaper from "@/assets/svg/by-torn-paper.svg";

export const metadata: Metadata = {
  title: "By the People",
};

/* Seed → field → harvest → market, then market → table → waste. */
const STRIP_TOP = [stripTop1, stripTop2, stripTop3, stripTop4, stripTop5, stripTop6, stripTop7];
const STRIP_BOTTOM = [stripBottom1, stripBottom2, stripBottom3, stripBottom4, stripBottom5, stripBottom6, stripBottom7];

export default function ByThePeoplePage() {
  return (
    <>
      <Responsibility />
      <Constitution />
      <Values />
      <WeBand />
      <HealthyIndia />
      <div aria-hidden className="h-10 lg:u-h-100" />
      <Showcase
        bg="bg-ros-lime"
        image={farmers}
        imageAlt="A farmer driving a red tractor through a paddy field"
        imageClass="lg:-u-l-144 lg:-u-t-234"
        label="Farmers"
        labelClass="left-4 top-3 lg:u-l-30 lg:u-t-19"
        headline="ROS is building an ecosystem where farmers are not just suppliers — they are an essential part of the system."
        headlineClass="text-ros-green lg:text-right lg:u-l-598 lg:u-t-33 lg:u-w-762 lg:u-text-48 lg:u-leading-50"
      />
      <FeatureRow
        tone="bg-ros-lime text-black"
        inset="lg:u-pl-169 lg:u-pr-156"
        items={[
          ["Better price", "Better value for every harvest."],
          ["Line of credit", "Financial support when it matters."],
          ["Logistic support", "Reliable movement from farm to market."],
        ]}
      />
      <Showcase
        bg="bg-ros-purple"
        image={mandiVendors}
        imageAlt="A smiling vendor holding up green beans at a busy mandi"
        imageClass="lg:u-l-847 lg:-u-t-202"
        imageFirst={false}
        label="Mandi vendors"
        labelClass="right-4 bottom-3 lg:right-auto lg:bottom-auto lg:u-l-1142 lg:u-t-249"
        headline="ROS is building a more organized mandi ecosystem — connecting people, information, produce, and opportunities."
        headlineClass="text-ros-purple text-center lg:u-l-72 lg:u-t-41 lg:u-w-665 lg:u-text-36 lg:u-leading-40"
        backdrop={
          <Image
            src={tornPaper}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full lg:-u-l-121 lg:-u-t-20 lg:h-auto lg:u-w-1011 lg:max-w-none"
          />
        }
      />
      <FeatureRow
        tone="bg-ros-purple text-white"
        inset="lg:u-pl-48 lg:u-pr-55"
        items={[
          ["Demand & supply management", "Better visibility. Better planning. Better movement."],
          ["Financial growth", "Build stronger businesses through better market opportunities."],
          ["Waste management", "Reduce wastage and improve the value of every harvest."],
        ]}
      />
      <Showcase
        bg="bg-ros-butter"
        image={marketVendors}
        imageAlt="A market vendor sitting among baskets of onions and green chillies"
        imageClass="lg:-u-l-110 lg:-u-t-203"
        label="Market vendors"
        labelClass="left-4 bottom-3 lg:bottom-auto lg:u-l-36 lg:u-t-245"
        headline="From daily struggle to organized opportunity."
        headlineClass="text-black text-center lg:u-l-610 lg:u-t-69 lg:u-w-766 lg:u-text-64 lg:u-leading-70"
      />
      <WordRow />
      <Showcase
        bg="bg-ros-green"
        image={oneRepublic}
        imageAlt="A mother and daughter choosing vegetables at a market stall"
        imageClass="lg:u-l-832 lg:-u-t-203"
        imageFirst={false}
        headline={
          <>
            One Republic.
            <br />
            One fair price.
            <br />
            Every way you shop.
          </>
        }
        headlineClass="text-white lg:u-l-62 lg:u-t-45 lg:u-w-770 lg:u-text-64 lg:u-leading-70"
      />
      <FeatureRow
        tone="bg-ros-green text-white"
        inset="lg:u-pl-51 lg:u-pr-51"
        uppercaseTitles={false}
        items={[
          ["Quick Commerce", "at your door, in minutes"],
          ["Cart Pickup", "fresh, from the cart nearest you"],
          ["Shop Takeaway", "walk in, walk out"],
          ["Mandi Access", "straight from the source, if that’s your way"],
        ]}
      />
    </>
  );
}

function HexStrip({ images }: { images: StaticImageData[] }) {
  return (
    <div className="flex justify-center">
      {images.map((src, i) => (
        <Image
          key={i}
          src={src}
          alt=""
          sizes="(min-width: 1024px) 231px, 31vw"
          className="h-auto w-[31%] shrink-0 lg:u-w-231"
        />
      ))}
    </div>
  );
}

function Responsibility() {
  return (
    <section className="overflow-hidden bg-white py-2 lg:u-pt-9 lg:u-pb-9">
      <h2 className="sr-only">The journey of food, from seed to waste</h2>
      <HexStrip images={STRIP_TOP} />
      <div className="flex items-center justify-center px-6 py-8 lg:p-0 lg:u-h-192">
        <h1 className="text-center font-brush text-[26px] leading-[1.5] text-ros-purple lg:u-text-44">
          <span className="relative inline-block">
            <Image
              src={scribble}
              alt=""
              aria-hidden
              className="pointer-events-none absolute top-[-1.25em] left-[-1.2em] h-[3.56em] w-[10em] max-w-none"
            />
            <span className="relative">Responsibility</span>
          </span>{" "}
          for a better world — by the people.
        </h1>
      </div>
      <HexStrip images={STRIP_BOTTOM} />
    </section>
  );
}

function Constitution() {
  return (
    <section className="bg-white px-6 py-10 lg:px-0 lg:u-pt-40 lg:u-pb-40">
      <p className="mx-auto max-w-[1263px] text-center text-lg leading-[1.25] lg:u-text-24 lg:u-leading-30">
        Honesty is the foundation of a better society. But honesty has no single
        definition — it is defined by the responsibility we take toward human
        life. So, we are building our own constitution: a commitment to growth,
        dignity, and collective progress. We will do what it takes, challenge
        what must change, and build the society we believe humanity deserves.
      </p>
    </section>
  );
}

function Values() {
  return (
    <section className="bg-ros-purple text-white">
      <ul className="mx-auto flex max-w-[1440px] flex-col items-center gap-2 px-6 py-6 text-center text-sm leading-[1.875] font-medium uppercase md:flex-row md:justify-between md:gap-4 lg:items-center lg:py-0 lg:u-h-100 lg:u-pl-100 lg:u-pr-100 lg:u-text-16">
        <li>Food connects everyone</li>
        <li>People build society</li>
        <li>Together, we build the future</li>
      </ul>
    </section>
  );
}

function WeBand() {
  return (
    <section className="bg-ros-green text-white">
      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-8 px-6 py-12 lg:block lg:p-0 lg:u-h-300">
        <p className="max-w-[867px] text-center text-lg leading-[1.25] lg:absolute lg:u-l-117 lg:u-t-75 lg:u-w-867 lg:u-text-24 lg:u-leading-30">
          Vegetables and fruits give us an everyday connection with society. ROS
          is using that connection to organize an entire ecosystem, bring people
          together, and turn collective action into nation-building.
        </p>
        <Hex className="grid aspect-[237/200] w-40 place-items-center bg-white lg:absolute lg:u-l-1026 lg:u-t-50 lg:u-w-237">
          <span className="font-brush text-[64px] leading-none text-ros-green lg:u-text-96">We</span>
        </Hex>
      </div>
    </section>
  );
}

const CHAIN = [
  { label: "Farmer", hex: "bg-black", text: "text-ros-green", left: "lg:u-l-320" },
  { label: "Mandi", hex: "bg-black", text: "text-ros-green", left: "lg:u-l-568" },
  { label: "Vendor", hex: "bg-black", text: "text-ros-green", left: "lg:u-l-810" },
  { label: "We", hex: "bg-ros-green", text: "text-white", left: "lg:u-l-1024" },
] as const;

function HealthyIndia() {
  return (
    <section className="bg-white px-6 pt-12 pb-6 text-center lg:px-0 lg:u-pt-43 lg:u-pb-13">
      <p className="font-brush text-xl leading-[1.25] lg:u-text-24 lg:u-leading-30">Our first brick</p>
      <h2 className="font-display text-[40px] leading-[1.1] text-ros-green uppercase lg:u-text-64 lg:u-leading-70">
        Healthy India Mission
      </h2>
      <p className="mx-auto mt-6 max-w-[1237px] text-base leading-normal lg:u-mt-42 lg:u-text-20 lg:u-leading-30">
        More than 40% of fruits and vegetables are wasted after harvest, while
        more than 20% of the population continues to face food insecurity.
      </p>

      <div className="relative mx-auto my-6 flex max-w-[1440px] items-center justify-center gap-1 sm:gap-3 lg:my-0 lg:block lg:u-h-282">
        <Bracket side="left" className="h-24 w-auto shrink-0 text-ros-green lg:absolute lg:u-l-154 lg:top-0 lg:h-auto lg:u-w-89" />
        <ol className="contents">
          {CHAIN.map((step) => (
            <li
              key={step.label}
              className={`relative grid w-[19%] max-w-[142px] shrink-0 place-items-center lg:absolute lg:max-w-none lg:u-t-67 lg:u-w-142 ${step.left}`}
            >
              <Hex className={`aspect-[142/120] w-full ${step.hex}`} />
              <span
                className={`absolute font-brush text-[clamp(12px,3.4vw,28px)] leading-none whitespace-nowrap lg:u-text-48 ${step.text}`}
              >
                {step.label}
              </span>
            </li>
          ))}
        </ol>
        <Bracket side="right" className="h-24 w-auto shrink-0 text-ros-green lg:absolute lg:u-l-1198 lg:u-t-6 lg:h-auto lg:u-w-89" />
      </div>

      <p className="mx-auto max-w-[1237px] text-base leading-normal lg:u-text-20 lg:u-leading-30">
        ROS is organizing the vegetable and fruit ecosystem to minimise this
        wastage, strengthen the journey from farm to people, and make fresh
        food accessible to every human being.
      </p>
    </section>
  );
}

type ShowcaseProps = {
  bg: string;
  image: StaticImageData;
  imageAlt: string;
  /** Desktop position of the 720×607 hexagon photo, in Figma px. */
  imageClass: string;
  /** On phones, whether the photo sits above the headline. */
  imageFirst?: boolean;
  label?: string;
  labelClass?: string;
  headline: ReactNode;
  headlineClass: string;
  backdrop?: ReactNode;
};

/** A 300px band with a big hexagon photo cut off by the band's edges. */
function Showcase({
  bg,
  image,
  imageAlt,
  imageClass,
  imageFirst = true,
  label,
  labelClass = "",
  headline,
  headlineClass,
  backdrop,
}: ShowcaseProps) {
  return (
    <section className={`overflow-hidden ${bg}`}>
      <div
        className={`relative mx-auto flex max-w-[1440px] lg:block lg:u-h-300 ${
          imageFirst ? "flex-col" : "flex-col-reverse"
        }`}
      >
        <div className="relative h-60 sm:h-72 lg:static lg:h-auto">
          <Image
            src={image}
            alt={imageAlt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={`h-full w-full object-cover lg:absolute lg:h-auto lg:u-w-720 lg:max-w-none ${imageClass}`}
          />
          {label ? (
            <p
              className={`absolute font-display text-2xl leading-none text-white uppercase lg:u-text-32 lg:u-leading-30 ${labelClass}`}
            >
              {label}
            </p>
          ) : null}
        </div>

        <div className="relative px-6 py-10 lg:static lg:p-0">
          {backdrop}
          <h2
            className={`relative font-display text-[28px] leading-[1.1] uppercase lg:absolute ${headlineClass}`}
          >
            {headline}
          </h2>
        </div>
      </div>
    </section>
  );
}

function FeatureRow({
  items,
  tone,
  inset,
  uppercaseTitles = true,
}: {
  items: [title: string, body: string][];
  /** Background and text colour classes. */
  tone: string;
  /** Desktop left/right padding, in Figma px. */
  inset: string;
  uppercaseTitles?: boolean;
}) {
  return (
    <section className={tone}>
      <ul
        className={`mx-auto grid max-w-[1440px] grid-cols-2 gap-x-4 gap-y-6 px-6 py-8 text-center lg:flex lg:items-center lg:justify-between lg:py-0 lg:u-h-100 ${
          items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"
        } ${inset}`}
      >
        {items.map(([title, body]) => (
          <li key={title}>
            <p className={`text-sm leading-[1.33] font-medium lg:u-text-15 lg:u-leading-20 ${uppercaseTitles ? "uppercase" : ""}`}>
              {title}
            </p>
            <p className="mt-1 text-xs leading-[1.4] lg:u-mt-4 lg:u-text-12">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function WordRow() {
  return (
    <section className="bg-ros-butter">
      <ul className="mx-auto grid max-w-[1440px] grid-cols-2 gap-4 px-6 py-6 text-center font-brush text-2xl leading-[1.5] md:grid-cols-4 lg:flex lg:items-center lg:justify-between lg:py-0 lg:u-h-100 lg:u-pl-169 lg:u-pr-109 lg:u-text-32">
        <li>Growth</li>
        <li>Supply</li>
        <li>Waste</li>
        <li>Customers</li>
      </ul>
    </section>
  );
}
