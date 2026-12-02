"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type AnimationEvent, type CSSProperties } from "react";

import founder from "@/assets/intro/founder.webp";
import meeting from "@/assets/intro/meeting.webp";
import weight from "@/assets/intro/weight.webp";
import brushEllipse from "@/assets/svg/intro-brush-ellipse.svg";
import rosLetters from "@/assets/svg/intro-ros-letters.svg";

import "./intro.css";

type Phase = "playing" | "skipped" | "done";
type Scene = "opening" | "weight" | "closing";

const openingDuration = 2800;
const weightDuration = 9840;
const stillDuration = 1800;
const playbackTimeout = 5000;

const introTiming = {
  "--opening-duration": `${openingDuration}ms`,
  "--weight-duration": `${weightDuration}ms`,
  "--still-duration": `${stillDuration}ms`,
} as CSSProperties;

/**
 * Full-screen intro shown on every full page load. It lives in the root
 * layout, so moving between tabs (client-side navigation) never replays it.
 */
export function IntroSplash() {
  const [phase, setPhase] = useState<Phase>("playing");
  const [scene, setScene] = useState<Scene>("opening");
  const weightVideo = useRef<HTMLVideoElement>(null);

  // Keep the page behind still while the intro covers it.
  useEffect(() => {
    if (phase === "done") return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "playing" || scene === "closing") return;

    if (scene === "opening") {
      const timer = window.setTimeout(() => setScene("weight"), openingDuration);
      return () => window.clearTimeout(timer);
    }

    const showClosing = () => setScene("closing");
    const video = weightVideo.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = window.setTimeout(showClosing, stillDuration);
      return () => window.clearTimeout(timer);
    }

    let active = true;
    let timer: number;

    function clearPlaybackTimer() {
      window.clearTimeout(timer);
    }

    function waitForPlayback() {
      clearPlaybackTimer();
      timer = window.setTimeout(showClosing, playbackTimeout);
    }

    function showStill() {
      if (!active) return;
      clearPlaybackTimer();
      timer = window.setTimeout(showClosing, stillDuration);
    }

    video.addEventListener("playing", clearPlaybackTimer);
    video.addEventListener("waiting", waitForPlayback);
    video.addEventListener("error", showStill);
    waitForPlayback();
    void video.play().catch(showStill);

    return () => {
      active = false;
      clearPlaybackTimer();
      video.removeEventListener("playing", clearPlaybackTimer);
      video.removeEventListener("waiting", waitForPlayback);
      video.removeEventListener("error", showStill);
      video.pause();
    };
  }, [phase, scene]);

  // Children animate too; only the root's own exit animation ends the intro.
  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) setPhase("done");
  }

  if (phase === "done") return null;

  return (
    <div
      className="intro"
      data-state={phase}
      data-scene={scene}
      style={introTiming}
      onAnimationEnd={handleAnimationEnd}
      role="region"
      aria-label="Introduction"
    >
      {/* Slide 1 — why we want to reach you */}
      <section className="intro-slide">
        <Image
          src={meeting}
          alt=""
          fill
          preload
          sizes="100vw"
          className="intro-bg-1 object-cover"
        />
        <div className="relative flex h-full flex-col items-center justify-center gap-2 px-6 text-center md:gap-4">
          <h2
            className="intro-s1-heading font-brush text-[clamp(30px,4.45vw,64px)] leading-[1.5]"
          >
            <span className="relative inline-block">
              <Image
                src={brushEllipse}
                alt=""
                aria-hidden
                className="intro-s1-ellipse pointer-events-none absolute top-[-0.25em] left-[6%] h-[1.42em] w-[86%]"
              />
              <span className="relative">Why we want</span>
            </span>{" "}
            to reach you
          </h2>
          <p
            className="intro-s1-body max-w-[1207px] text-[clamp(17px,2.5vw,36px)] leading-[1.39]"
          >
            We believe every vegetable you buy carries the power to build a
            better society — one where life is meant to be enjoyed, not just
            survived. That&rsquo;s the belief we exist for.
          </p>
        </div>
      </section>

      {/* Slide 2 — the 1 kg weight becomes the ROS logo. */}
      <section className="intro-slide intro-slide-2 grid place-items-center bg-black">
        <video
          ref={weightVideo}
          src="/intro/weight.mp4"
          poster={weight.src}
          width={weight.width}
          height={weight.height}
          preload="auto"
          muted
          playsInline
          aria-label="A one-kilogram market weight transforms into the ROS logo"
          onEnded={() => {
            if (phase === "playing") setScene("closing");
          }}
          className="h-auto w-[min(70vw,56vh)] max-w-[560px]"
        />
      </section>

      {/* Slide 3 — ROS: for, by and of the people */}
      <section className="intro-slide intro-slide-3">
        <Image
          src={founder}
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="intro-bg-3 object-cover object-[50%_60%]"
        />
        <div className="absolute inset-x-0 top-[16vh] flex justify-center px-6 md:top-[18vh]">
          <div className="relative w-full max-w-[1239px]">
            <Image
              src={rosLetters}
              alt=""
              aria-hidden
              className="intro-ros absolute top-1/2 left-1/2 h-auto w-[min(80vw,651px)] -translate-x-[46%] -translate-y-1/2 md:w-[45vw]"
            />
            <p
              className="intro-s3-body relative text-center text-[clamp(14px,1.39vw,20px)] leading-[2] font-medium tracking-[-0.01em] text-black"
            >
              We mean the Republic of Sabjiwala (ROS). Our vision belongs to
              everyone who eats vegetables and fruit — and everyone who shares
              in that vision, we call a member of the ROS Society. For every
              member of the ROS Society, we are building a system designed to
              make life as good as they deserve it to be — a system that works
              for the people, by the people, similar to a democracy.
              That&rsquo;s why we call it the ROS System.
            </p>
          </div>
        </div>
        <p className="absolute bottom-[6vh] left-[7vw] font-brush text-[clamp(32px,4.45vw,64px)] leading-[1.5625]">
          <span className="intro-line block text-ros-green">For the people</span>
          <span className="intro-line block text-ros-purple">By the people</span>
          <span className="intro-line block text-ros-orange">Of the people</span>
        </p>
      </section>

      {/* One countdown runs across all three slides. */}
      <div
        aria-hidden
        className="intro-timer absolute top-[clamp(20px,7.5vh,72px)] left-[clamp(20px,7vw,100px)] font-brush text-[clamp(32px,4.45vw,64px)] leading-none text-ros-green tabular-nums"
      />

      <button
        type="button"
        onClick={() => setPhase("skipped")}
        className="intro-skip absolute top-[clamp(16px,4vh,40px)] right-[clamp(16px,3vw,48px)] rounded-full bg-black/40 px-4 py-2 text-sm text-white backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ros-green"
      >
        Skip intro
      </button>
    </div>
  );
}
