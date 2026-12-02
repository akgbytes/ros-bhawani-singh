import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";

import { Bracket } from "@/components/bracket";
import { Hex } from "@/components/hex";
import { INSTAGRAM_PROFILE_URL } from "@/components/social-icons";

import heroChild from "@/assets/for/hero-child.webp";
import missionCouncil from "@/assets/for/mission-council.webp";
import missionCropCare from "@/assets/for/mission-crop-care.webp";
import missionFarmvers from "@/assets/for/mission-farmvers.webp";
import missionHealthyIndia from "@/assets/for/mission-healthy-india.webp";
import purposeFaint1 from "@/assets/for/purpose-faint-1.webp";
import purposeFaint2 from "@/assets/for/purpose-faint-2.webp";
import purposeFaint3 from "@/assets/for/purpose-faint-3.webp";
import purposeFaint4 from "@/assets/for/purpose-faint-4.webp";
import purposeFaint5 from "@/assets/for/purpose-faint-5.webp";
import purposeFaint6 from "@/assets/for/purpose-faint-6.webp";
import purposeMan from "@/assets/for/purpose-man.webp";
import visionFaint1 from "@/assets/for/vision-faint-1.webp";
import visionFaint2 from "@/assets/for/vision-faint-2.webp";
import visionFaint3 from "@/assets/for/vision-faint-3.webp";
import visionFaint4 from "@/assets/for/vision-faint-4.webp";
import brushHandle from "@/assets/svg/brush-handle.svg";
import purposeBrush from "@/assets/svg/for-purpose-brush.svg";
import scribbleVision from "@/assets/svg/scribble-vision.svg";

export const metadata: Metadata = {
  title: "For the People",
};

export default function ForThePeoplePage() {
  return (
    <div className="bg-ros-lime">
      <Vision />
      <Purpose />
      <MissionsIntro />
      <MissionList />
      <Closing />
    </div>
  );
}

/* Faded hexagon photos used as texture on desktop. Opacity is baked into the images. */
function Faint({ src, className }: { src: StaticImageData; className: string }) {
  return (
    <Image
      src={src}
      alt=""
      sizes="260px"
      className={`absolute hidden h-auto lg:block ${className}`}
    />
  );
}

function Vision() {
  return (
    <section className="overflow-hidden lg:u-pt-50">
      <div className="relative mx-auto max-w-[1440px] lg:overflow-hidden lg:u-h-600">
        <Faint src={visionFaint1} className="u-l-783 u-t-238 u-w-259" />
        <Faint src={visionFaint2} className="u-l-527 u-t-385 u-w-259" />
        <Faint src={visionFaint3} className="u-l-1152 u-t-382 u-w-259" />
        <Faint src={visionFaint4} className="u-l-1152 u-t-30 u-w-259" />

        <Image
          src={heroChild}
          alt="A young boy in a crowd, looking up"
          preload
          sizes="(min-width: 1024px) 62vw, 120vw"
          className="-ml-[30%] h-auto w-[120%] max-w-none -mt-[18%] lg:absolute lg:m-0 lg:-u-l-214 lg:-u-t-115 lg:u-w-885"
        />

        <div className="px-6 pt-10 pb-14 text-center lg:contents">
          <h1 className="font-display text-[34px] leading-[1.1] text-ros-green uppercase lg:absolute lg:u-l-423 lg:u-t-132 lg:u-w-990 lg:u-text-64 lg:u-leading-70">
            A vision for the{" "}
            <span className="relative inline-block">
              <Image
                src={scribbleVision}
                alt=""
                aria-hidden
                className="pointer-events-none absolute top-[-0.75em] left-[-1.8em] h-[2.2em] w-[6.95em] max-w-none"
              />
              <span className="relative">world</span>
            </span>
          </h1>
          <p className="mx-auto mt-8 max-w-[688px] text-lg leading-[1.4] font-medium lg:absolute lg:m-0 lg:u-l-656 lg:u-t-242 lg:u-w-688 lg:u-text-24 lg:u-leading-30">
            To build a society where every person can live with better access,
            better opportunities, and a healthier life. A society built by the
            people, shaped by the people, and created for the people — where
            everyday systems work for human life, not against it. One connected
            ecosystem. One collective vision. A better society for everyone.
          </p>
        </div>
      </div>
    </section>
  );
}

function Purpose() {
  return (
    <section className="overflow-hidden lg:u-pt-50">
      <div className="relative mx-auto flex max-w-[1440px] flex-col lg:block lg:overflow-hidden lg:u-h-600">
        <Faint src={purposeFaint1} className="u-l-25 u-t-32 u-w-263" />
        <Faint src={purposeFaint2} className="u-l-331 u-t-32 u-w-263" />
        <Faint src={purposeFaint3} className="u-l-747 u-t-41 u-w-263" />
        <Faint src={purposeFaint4} className="u-l-52 u-t-373 u-w-263" />
        <Faint src={purposeFaint5} className="u-l-412 u-t-380 u-w-263" />
        <Faint src={purposeFaint6} className="u-l-721 u-t-379 u-w-263" />

        <div className="relative px-8 py-12 text-center lg:static lg:p-0">
          <Image
            src={purposeBrush}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full lg:-u-l-132 lg:u-t-143 lg:h-auto lg:u-w-1088"
          />
          <div className="relative lg:absolute lg:u-l-70 lg:u-t-213 lg:u-w-784">
            <h2 className="font-brush text-[40px] leading-[1.1] lg:u-text-64 lg:u-leading-70">
              Purpose of life
            </h2>
            <p className="mt-3 font-brush text-xl leading-[1.4] lg:u-mt-22 lg:u-text-36 lg:u-leading-50">
              Designing world biggest project in human history.
            </p>
          </div>
        </div>

        <Image
          src={purposeMan}
          alt="The founder of ROS mid-conversation, raising one finger"
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="ml-auto h-auto w-[92%] lg:absolute lg:m-0 lg:u-l-854 lg:-u-t-76 lg:u-w-802 lg:max-w-none"
        />
      </div>
    </section>
  );
}

function MissionsIntro() {
  return (
    <section className="px-6 pt-14 pb-10 text-center lg:px-0 lg:u-pt-120 lg:u-pb-59">
      <h2 className="font-brush text-[64px] leading-[1.1] tracking-[0.01em] lg:u-text-128 lg:u-leading-141">
        Missions
      </h2>
      <p className="mx-auto mt-3 max-w-[1232px] text-xl leading-[1.15] tracking-[0.01em] lg:u-mt-8 lg:u-text-32 lg:u-leading-35">
        To build a healthier, more self-reliant society, we&rsquo;ve launched a
        series of ground-level missions — each designed to solve one problem at
        its root.
      </p>
    </section>
  );
}

type Mission = {
  title?: string;
  body: string;
  band: string;
  side: "left" | "right";
  image?: { src: StaticImageData; alt: string };
};

const MISSIONS: Mission[] = [
  {
    title: "Healthy India Mission",
    body: "Organizing the journey from farm to consumer to ensure no plate goes empty and no farmer goes unpaid.",
    band: "bg-ros-purple",
    side: "left",
    image: { src: missionHealthyIndia, alt: "Children in a crowd" },
  },
  {
    title: "Crop Care Mission",
    body: "Standing with the farmer from seed to harvest, so every crop finds its true value.",
    band: "bg-ros-green",
    side: "right",
    image: { src: missionCropCare, alt: "A speaker on stage at a food waste event" },
  },
  {
    title: "Sabjiwala Council",
    body: "Giving every vendor a seat at the table, so the market is governed by those who run it.",
    band: "bg-ros-red",
    side: "left",
    image: { src: missionCouncil, alt: "A large group photo of council members" },
  },
  {
    title: "Farmvers",
    body: "Connecting every farmer to the demand that deserves their harvest.",
    band: "bg-ros-mustard",
    side: "right",
    image: { src: missionFarmvers, alt: "A farmer standing in a cotton field" },
  },
  {
    body: "And we’re open to joining hands with any mission that shares this vision — because building a better society isn’t a solo mission, it’s a shared one.",
    band: "bg-ros-forest",
    side: "left",
  },
];

function MissionList() {
  return (
    <section className="lg:u-pt-82 lg:u-pb-82">
      <ul className="mx-auto flex max-w-[1440px] flex-col gap-6 lg:u-gap-69">
        {MISSIONS.map((mission) => (
          <MissionRow key={mission.body} mission={mission} />
        ))}
      </ul>
    </section>
  );
}

function MissionRow({ mission }: { mission: Mission }) {
  const left = mission.side === "left";
  const isLast = !mission.image;

  return (
    <li
      className={`relative flex items-center gap-4 px-6 py-6 text-white lg:block lg:p-0 lg:u-h-200 ${
        left ? "flex-row-reverse" : ""
      }`}
    >
      {/* Colour band. On desktop it stops short of the hexagon on one side. */}
      <div
        aria-hidden
        className={`absolute inset-y-0 inset-x-0 ${mission.band} ${
          left ? "lg:bleed-l lg:right-[27.5%]" : "lg:bleed-r lg:left-[27.7%]"
        }`}
      />

      {mission.image ? (
        <Image
          src={mission.image.src}
          alt={mission.image.alt}
          sizes="(min-width: 1024px) 232px, 112px"
          className={`relative h-auto w-28 shrink-0 lg:absolute lg:top-0 lg:u-w-232 ${
            left ? "lg:u-l-965" : "lg:u-l-242"
          }`}
        />
      ) : (
        <Hex className="relative aspect-[232/200] w-28 shrink-0 bg-ros-purple lg:absolute lg:top-0 lg:u-l-965 lg:u-w-232" />
      )}

      {isLast ? (
        <>
          <Bracket side="left" className="absolute hidden text-ros-green lg:block lg:u-l-904 lg:-u-t-39 lg:u-w-89" />
          <Bracket side="right" className="absolute hidden text-ros-green lg:block lg:u-l-1163 lg:-u-t-38 lg:u-w-89" />
        </>
      ) : null}

      <div
        className={`relative flex-1 lg:absolute lg:inset-y-0 lg:flex lg:flex-col lg:justify-center ${
          left ? "lg:u-l-189" : "lg:u-l-586"
        } ${isLast ? "lg:u-w-696" : "lg:u-w-666"}`}
      >
        {mission.title ? (
          <h3 className="text-2xl leading-[1.1] tracking-[0.01em] lg:u-text-40 lg:u-leading-44">
            {mission.title}
          </h3>
        ) : null}
        <p
          className={`text-base leading-[1.1] tracking-[0.01em] lg:u-text-24 lg:u-leading-26 ${
            mission.title ? "mt-2 lg:u-mt-9" : ""
          }`}
        >
          {mission.body}
        </p>
      </div>
    </li>
  );
}

function Closing() {
  return (
    <section className="px-6 pt-12 pb-10 lg:px-0 lg:pt-0 lg:pb-0">
      <div className="relative mx-auto max-w-[1440px] lg:u-h-200">
        <p className="mx-auto max-w-[1271px] text-center text-2xl leading-[1.1] tracking-[0.01em] lg:u-pt-9 lg:u-text-32 lg:u-leading-35">
          With support or without it, I will keep building this — for society,
          until it&rsquo;s done. Collaboration is welcome, but it was never the
          condition.
        </p>
        <a
          href={INSTAGRAM_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-6 ml-auto grid aspect-[340/98] w-[240px] place-items-center underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 lg:absolute lg:m-0 lg:u-l-1049 lg:u-t-102 lg:u-w-340"
        >
          <Image src={brushHandle} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
          <span className="relative text-lg tracking-[0.01em] lg:u-text-24">@thementor_0</span>
        </a>
      </div>
    </section>
  );
}
