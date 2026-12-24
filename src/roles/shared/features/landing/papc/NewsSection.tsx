"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { announcementCategoryLabel } from "@/domain/announcements";
import { usePublicAnnouncements } from "@/roles/shared/features/announcements/use-announcements";

import { NewBadge, NewsImage, byLatest, formatThaiDate, isNew, newsHref, useToday } from "./news-shared";

const MAX_CARDS = 6;

interface NewsSectionProps {
  showViewAll?: boolean;
}

export function NewsSection({ showViewAll = false }: NewsSectionProps) {
  const today = useToday();
  const { announcements, isReady, error } = usePublicAnnouncements();
  // ใช้ชุดประกาศเดียวกับหน้ารวม แต่ไม่ปนข้อมูลตัวอย่างเมื่อมีรายการที่เผยแพร่จริงแล้ว
  const published = announcements.filter((item) => !item.id.startsWith("seed-"));
  const latest = byLatest(published.length ? published : announcements).slice(0, MAX_CARDS);

  return (
    <section
      id="news"
      aria-labelledby="home-news-heading"
      className="relative scroll-mt-20 overflow-hidden bg-card pt-2 pb-5 sm:bg-olive-75 sm:py-16"
    >
      {/* Subtle decorative olive SVG wave matching HomeNewsSection */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 w-full opacity-45 max-sm:hidden sm:h-60"
      >
        <path
          className="fill-olive-180"
          d="M0,128L80,144C160,160,320,192,480,181.3C640,171,800,117,960,101.3C1120,85,1280,107,1360,117.3L1440,128L1440,240L1360,240C1280,240,1120,240,960,240C800,240,640,240,480,240C320,240,160,240,80,240L0,240Z"
        />
        <path
          className="fill-olive-190"
          fillOpacity="0.6"
          d="M0,192L96,176C192,160,384,128,576,133.3C768,139,960,181,1152,186.7C1344,192,1400,160,1440,144L1440,240L0,240Z"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full px-5 sm:px-4 min-[769px]:w-[90%] min-[769px]:max-w-[1536px] min-[769px]:px-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-8 sm:items-end sm:gap-4">
          <h2 id="home-news-heading" className="text-xl font-semibold leading-none text-foreground sm:text-[2.2rem]">
            ข่าวสาร
          </h2>
          {showViewAll && (
            <Link
              href="/news"
              className="inline-flex shrink-0 items-center gap-1.5 text-base font-semibold text-brand transition hover:text-olive-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand max-sm:text-sm"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {isReady && latest.length === 0 && (
          <p className="text-muted-foreground">{error || "ยังไม่มีข่าวสารที่เผยแพร่"}</p>
        )}
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1.5 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {latest.map((news) => (
            <Link
              key={news.id}
              href={newsHref(news)}
              className="group flex w-[46%] min-w-0 shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-card text-left shadow-landing-card transition duration-200 hover:shadow-landing-card-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:w-auto sm:rounded-[1.25rem] motion-safe:sm:hover:-translate-y-1"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-olive-150">
                <NewsImage
                  news={news}
                  sizes="(min-width: 1750px) 483px, (min-width: 1024px) calc(30vw - 29px), (min-width: 769px) calc(45vw - 32px), (min-width: 640px) calc(50vw - 28px), calc(46vw - 18px)"
                  className="object-cover transition duration-300 motion-safe:group-hover:scale-105"
                />
                <span className="absolute right-4 top-4 rounded-full bg-olive-500 px-4 py-[5.6px] text-[12.8px] font-medium text-primary-foreground shadow-xs max-sm:top-auto max-sm:right-auto max-sm:bottom-[7.2px] max-sm:left-[7.2px] max-sm:bg-card/92 max-sm:px-[8.8px] max-sm:py-[2.9px] max-sm:text-[10.4px] max-sm:leading-[1.5] max-sm:text-olive-800 max-sm:shadow-none">
                  {announcementCategoryLabel(news.category)}
                </span>
                {news.id.startsWith("seed-") ? (
                  <span className="absolute top-2 left-2 rounded-md bg-card px-1.5 py-0.5 text-[10px] font-semibold text-foreground sm:top-3 sm:left-3 sm:px-2 sm:py-1 sm:text-xs">
                    ข้อมูลตัวอย่าง
                  </span>
                ) : isNew(news.publishedAt, today) && (
                  <NewBadge className="absolute top-4 left-4 max-sm:top-[7.2px] max-sm:left-[7.2px] max-sm:px-2 max-sm:py-0.5 max-sm:text-[10px]" />
                )}
              </div>

              <div className="flex flex-1 flex-col px-[0.7rem] pt-[0.65rem] pb-3 sm:p-6">
                <time dateTime={news.publishedAt} className="mb-1.5 text-[10px] font-medium text-brand sm:text-xs">
                  {formatThaiDate(news.publishedAt)}
                </time>
                <h3 className="mb-1.5 line-clamp-2 text-[0.82rem] font-semibold leading-snug text-foreground transition group-hover:text-brand sm:mb-2 sm:text-[1.15rem] sm:leading-[1.4]">
                  {news.title}
                </h3>
                <p className="line-clamp-2 text-[0.68rem] leading-[1.45] text-muted-foreground sm:line-clamp-3 sm:text-[0.95rem] sm:leading-[1.6]">
                  {news.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </section>
  );
}
