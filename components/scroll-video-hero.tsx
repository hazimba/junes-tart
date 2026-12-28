"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const scenes = [
  {
    label: "01 — PERMULAAN",
    title: "Semuanya bermula dengan nenas.",
    description:
      "Dipilih yang elok dan cukup masak. Sebab kalau nak sedap sampai ke hati, kena start dengan bahan yang betul.",
    start: 0,
    end: 1.65,
  },
  {
    label: "02 — MANISNYA",
    title: "Dimasak perlahan, penuh sabar.",
    description:
      "Dikacau sikit demi sikit sampai pekat berkilat. Manis dia naik, masam dia still ada. Perfect balance!",
    start: 1.65,
    end: 3.3,
  },
  {
    label: "03 — PROSESNYA",
    title: "Sabar itu rahsianya.",
    description:
      "Tak boleh rush. Macam mak selalu pesan, buat kuih raya kena ada hati, baru jadi sedap.",
    start: 3.3,
    end: 5,
  },
  {
    label: "04 — AIR TANGAN",
    title: "Dibentuk dengan kasih sayang.",
    description:
      "Pastri buttery di luar, inti nenas di tengah. Satu per satu kami siapkan, macam untuk family sendiri.",
    start: 5,
    end: 6.65,
  },
  {
    label: "05 — AROMANYA",
    title: "Bau yang buat rindu kampung.",
    description:
      "Bila tart mula naik warna keemasan, satu rumah wangi. Terus rasa macam esok dah nak raya!",
    start: 6.65,
    end: 8.3,
  },
  {
    label: "06 — SAAT BERSAMA",
    title: "Raya lagi manis bila dikongsi.",
    description:
      "Buka balang, hulur pada yang tersayang. Sambil borak dan gelak sama-sama, that's the moment kita tunggu setahun.",
    start: 8.3,
    end: 10,
  },
];

const ScrollVideoHero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(0);

  const [activeScene, setActiveScene] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useGSAP(
    () => {
      const video = videoRef.current;

      if (!video || !isReady) return;

      const playback = { time: 0 };

      const updateVideo = () => {
        const time = playback.time;

        if (!video.seeking && Math.abs(video.currentTime - time) > 0.025) {
          video.currentTime = time;
        }

        const sceneTime = (time / video.duration) * 10;

        const index = scenes.findIndex(
          (scene) => sceneTime >= scene.start && sceneTime < scene.end
        );

        const nextScene = index === -1 ? scenes.length - 1 : index;

        if (sceneRef.current !== nextScene) {
          sceneRef.current = nextScene;
          setActiveScene(nextScene);
        }

        gsap.set(progressRef.current, {
          scaleX: time / video.duration,
        });
      };

      const tween = gsap.to(playback, {
        time: Math.max(0, video.duration - 0.04),
        ease: "none",
        onUpdate: updateVideo,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });

      video.addEventListener("seeked", updateVideo);

      return () => {
        video.removeEventListener("seeked", updateVideo);
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    {
      scope: containerRef,
      dependencies: [isReady],
      revertOnUpdate: true,
    }
  );

  useGSAP(
    () => {
      gsap.fromTo(
        textRef.current,
        {
          opacity: 0,
          y: 30,
          filter: "blur(6px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          ease: "power3.out",
        }
      );
    },
    {
      dependencies: [activeScene],
      revertOnUpdate: true,
    }
  );

  const scene = scenes[activeScene];

  return (
    <section ref={containerRef} className="relative h-[500svh] bg-[#1c160f]">
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* Background video */}
        <video
          ref={videoRef}
          src="/videos/tart-nenas-optimized.mp4"
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setIsReady(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/20" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

        {/* Brand */}
        <div className="absolute inset-x-0 top-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-8 md:px-12">
          <Link
            href="/"
            className="font-serif text-2xl tracking-tight text-[#fff5df]"
          >
            juns<span className="italic"> Tart</span>
          </Link>

          <span className="text-[10px] uppercase tracking-[0.25em] text-white/70 md:text-xs">
            Raya Collection
          </span>
        </div>

        {/* Scene content */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 md:px-12">
          <div ref={textRef} className="max-w-2xl">
            <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-[#eac27b] md:text-base">
              {scene.label}
            </p>

            <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-[#fff5df] sm:text-6xl md:text-8xl">
              {scene.title}
            </h1>

            <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-white/95 md:text-2xl">
              {scene.description}
            </p>
          </div>
        </div>

        {/* Scene navigation indicator */}
        <div className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex">
          {scenes.map((_, index) => (
            <div
              key={index}
              className={`h-[2px] rounded-full transition-all duration-300 ${
                activeScene === index ? "w-10 bg-[#eac27b]" : "w-4 bg-white/30"
              }`}
            />
          ))}
        </div>

        {/* Bottom information */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-6 pb-8 md:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-white/90">
                <ArrowDown className="size-4 animate-bounce" />

                <span className="text-sm uppercase tracking-[0.15em] md:text-base">
                  {activeScene === scenes.length - 1
                    ? "Jom tengok tart kami"
                    : "Scroll untuk lihat lagi"}
                </span>
              </div>

              <span className="text-base tabular-nums text-white/90">
                {String(activeScene + 1).padStart(2, "0")}
                {" / "}
                {String(scenes.length).padStart(2, "0")}
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-[2px] w-full bg-white/20">
              <div
                ref={progressRef}
                className="h-full origin-left scale-x-0 bg-[#eac27b]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollVideoHero;
