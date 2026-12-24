"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "./LanguageProvider";
import styles from "./HeroBanner.module.css";
import { publicFeatures } from "./public-features";

type Copy = [th: string, en: string];
type BannerSlide = {
  id: string;
  title: Copy;
  caption: Copy;
  photo?: { src: string; position: string };
  action?: { href: string; label: Copy };
};

// ภาพเดิมและพื้นกราฟิกใช้ชั่วคราวจนกว่าจะได้รับภาพแบนเนอร์จริง
const SLIDES: BannerSlide[] = [
  {
    id: "college",
    title: ["ราชวิทยาลัยเภสัชกรรม", "Royal College of Pharmacy"],
    caption: ["ราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย", "The Royal College of Pharmacy of Thailand"],
    photo: { src: "/images/banner/photo-lab.png", position: "object-[85%_50%]" },
  },
  {
    id: "training",
    title: publicFeatures.trainingApplications ? ["สมัครฝึกอบรม", "Apply for training"] : ["การฝึกอบรม", "Training"],
    caption: ["ติดตามข้อมูลการฝึกอบรมจากประกาศของราชวิทยาลัย", "Follow the Royal College training announcements"],
    photo: { src: "/images/banner/photo-counsel.png", position: "object-[88%_50%]" },
    action: publicFeatures.trainingApplications
      ? { href: "/admission", label: ["สมัครฝึกอบรม", "Apply for training"] }
      : undefined,
  },
  {
    id: "professional-development",
    title: ["การพัฒนาวิชาชีพ", "Professional development"],
    caption: ["องค์ความรู้และความเชี่ยวชาญเฉพาะทางด้านเภสัชกรรม", "Specialist knowledge in pharmacy practice"],
  },
  {
    id: "news",
    title: ["ข่าวสารราชวิทยาลัย", "Royal College news"],
    caption: ["ติดตามข่าวสารและประกาศจากราชวิทยาลัย", "Read updates and announcements from the Royal College"],
  },
  {
    id: "specialty-colleges",
    title: ["วิทยาลัยเฉพาะทาง", "Specialty colleges"],
    caption: ["ภายใต้ราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย", "Under the Royal College of Pharmacy of Thailand"],
    photo: { src: "/images/banner/photo-shelf.png", position: "object-[50%_30%]" },
  },
];

const AUTOPLAY_MS = 5000;
const wrap = (index: number) => (index + SLIDES.length) % SLIDES.length;

export function HeroBanner() {
  const { t } = useLang();
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!autoplay || hovered || focused || window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    const timer = window.setTimeout(() => setCurrent((index) => wrap(index + 1)), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, current, focused, hovered]);

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label={t("แบนเนอร์ประชาสัมพันธ์ราชวิทยาลัยเภสัชกรรม", "Royal College of Pharmacy announcements")}
      className="relative aspect-[3/1] w-full overflow-hidden bg-brand"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        setCurrent((index) => wrap(index + (e.key === "ArrowRight" ? 1 : -1)));
      }}
    >
      <div className="absolute inset-0" aria-live={!autoplay || focused ? "polite" : "off"}>
        {SLIDES.map((slide, index) => {
          const active = index === current;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={t(`สไลด์ที่ ${index + 1} จาก ${SLIDES.length}`, `Slide ${index + 1} of ${SLIDES.length}`)}
              aria-hidden={!active}
              inert={!active}
              className={`absolute inset-0 flex items-center overflow-hidden bg-brand text-primary-foreground transition-opacity duration-500 motion-reduce:transition-none ${active ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}
            >
              {slide.photo && (
                <div className="absolute inset-0 sm:left-auto sm:w-[70%]">
                  <Image
                    src={slide.photo.src}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 70vw, 100vw"
                    preload={index === 0}
                    loading={index === 0 ? undefined : "lazy"}
                    className={`object-cover ${slide.photo.position}`}
                  />
                </div>
              )}
              <div className={styles.shade} aria-hidden="true" />
              <div className={styles.rays} aria-hidden="true" />
              <div className="relative px-4 pb-6 sm:px-[30px] lg:px-16 lg:pb-10">
                <h2 className="text-[clamp(1.125rem,4vw,3.5rem)] leading-tight font-semibold">
                  {t(...slide.title)}
                </h2>
                <p className="mt-2 hidden max-w-lg text-sm text-primary-foreground/95 sm:block lg:mt-4 lg:text-lg">
                  {t(...slide.caption)}
                </p>
                {slide.action && (
                  <Link href={slide.action.href} className="mt-1 inline-block rounded font-semibold underline underline-offset-4 sm:mt-3">
                    {t(...slide.action.label)}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-x-0 bottom-1.5 z-20 mx-auto w-fit sm:bottom-4">
        <button
          type="button"
          className="sr-only focus:not-sr-only focus:absolute focus:bottom-full focus:left-1/2 focus:mb-1 focus:-translate-x-1/2 focus:rounded-full focus:bg-black/75 focus:px-3 focus:py-1 focus:text-xs focus:whitespace-nowrap focus:text-white focus:outline-2 focus:outline-white"
          onClick={() => setAutoplay((value) => !value)}
        >
          {autoplay ? t("หยุดเลื่อนอัตโนมัติ", "Pause autoplay") : t("เปิดเลื่อนอัตโนมัติ", "Resume autoplay")}
        </button>
        <div
          role="group"
          aria-label={t("เลือกสไลด์แบนเนอร์", "Choose banner slide")}
          className="relative isolate flex w-fit items-center px-1.5 before:pointer-events-none before:absolute before:inset-x-0 before:inset-y-[3px] before:-z-10 before:rounded-full before:bg-black/35"
        >
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={t(`ไปยังสไลด์ที่ ${index + 1}: ${slide.title[0]}`, `Go to slide ${index + 1}: ${slide.title[1]}`)}
              aria-current={current === index ? "true" : undefined}
              onClick={() => setCurrent(index)}
              className={`grid h-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white ${current === index ? "w-[22px]" : "w-3"}`}
            >
              <span aria-hidden="true" className={`h-1.5 rounded-full ${current === index ? "w-4 bg-white" : "w-1.5 bg-white/55"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
