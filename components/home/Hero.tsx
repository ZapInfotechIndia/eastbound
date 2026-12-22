
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/Button";
import { MoveRight } from "lucide-react";

const videoIDs = ["video1", "video2", "video3"];

const Hero = () => {
  const router = useRouter();
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [nextVideoIndex, setNextVideoIndex] = useState(1);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setNextVideoIndex((activeVideoIndex + 1) % videoIDs.length);
      setIsFading(true);
    }, 6000);

    return () => clearInterval(interval);
  }, [activeVideoIndex]);

  const handleFadeEnd = () => {
    if (isFading) {
      setActiveVideoIndex(nextVideoIndex);
      setNextVideoIndex((nextVideoIndex + 1) % videoIDs.length);
      setIsFading(false);
    }
  };

  const changeSlide = (index: number) => {
    if (index === activeVideoIndex) return;
    setNextVideoIndex(index);
    setIsFading(true);
  };

  return (
    <section className="relative isolate h-dvh min-h-dvh w-full overflow-hidden">
      <div className="absolute inset-0 -z-20 h-full w-full bg-black">
        <video
          key={videoIDs[activeVideoIndex]}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={`/videos/hero/${videoIDs[activeVideoIndex]}.webp`}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1500ms] ease-in-out ${
            isFading ? "opacity-0" : "opacity-100"
          }`}
        >
          <source
            src={`/videos/hero/${videoIDs[activeVideoIndex]}.mp4`}
            type="video/mp4"
          />
        </video>

        <video
          key={videoIDs[nextVideoIndex]}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={`/videos/hero/${videoIDs[nextVideoIndex]}.webp`}
          onCanPlay={() => {}}
          onTransitionEnd={handleFadeEnd}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1500ms] ease-in-out ${
            isFading ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <source
            src={`/videos/hero/${videoIDs[nextVideoIndex]}.mp4`}
            type="video/mp4"
          />
        </video>
      </div>

      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/75 via-black/25 to-black/10" />

      <div className="relative z-10 container flex h-full w-full items-end pt-32 pb-10 sm:pt-36 sm:pb-16 lg:pb-24">
        <div className="max-w-3xl">
          <div
            className="mb-4 flex items-center gap-2"
            aria-label="Hero slide indicators"
          >
            {videoIDs.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 w-2 rounded-full border border-white/70 transition-all duration-300 ${
                  (isFading ? nextVideoIndex : activeVideoIndex) === index
                    ? "bg-white"
                    : "bg-white/35"
                }`}
                onClick={() => changeSlide(index)}
              />
            ))}
          </div>

          <h1 className="text-[2.15rem] uppercase leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl sm:leading-[1.08] lg:text-5xl">
            <span className="text-[2.55rem] sm:text-4xl lg:text-6xl">
              20
            </span>{" "}
            Years of
            <br className="sm:hidden" /> Extraordinary Journeys &
            <span className="mt-1 block sm:mt-0">
              Timeless Expeditions
            </span>
          </h1>

          <p className="mt-5 mb-6 max-w-xl text-sm leading-6 text-white/85 sm:text-sm sm:leading-7">
            From luxury FITs and incentive travel to photography, culinary tours
            and educational trips, Eastbound designs classic, seamless and
            signature travel experiences across India, Nepal, Bhutan, Sri Lanka
            and the UAE for tour operators, travel agents, wholesalers globally.
          </p>

          <Button
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => router.push("/contact")}
          >
            Talk to our experts <MoveRight />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;