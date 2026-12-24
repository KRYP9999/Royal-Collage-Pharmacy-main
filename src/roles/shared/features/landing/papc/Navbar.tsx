"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
  type ReactNode,
} from "react";
import { ChevronDown, Globe, LogIn, Menu, X } from "lucide-react";
import { institutionInfo } from "@/roles/shared/data";
import { useLang, type Lang } from "./LanguageProvider";
import { publicFeatures } from "./public-features";

interface NavItem {
  label: string;
  labelEn: string;
  href: string;
  external?: boolean;
}

const NAV_LINKS: NavItem[] = [
  { label: "หน้าแรก", labelEn: "Home", href: "/" },
  { label: "วิทยาลัย", labelEn: "Colleges", href: "/#colleges" },
  { label: "งานบริการ", labelEn: "Services", href: "/service" },
  { label: "ฝึกอบรม", labelEn: "Training", href: "/training" },
  { label: "ข่าวสาร", labelEn: "News", href: "/news" },
  { label: "กฎหมาย", labelEn: "Laws", href: "/laws" },
  { label: "ดาวน์โหลด", labelEn: "Downloads", href: "/announcements" },
  { label: "ติดต่อ", labelEn: "Contact", href: "/contact" },
];

const LOGIN_URL = "/login";
const LOGO_SRC = "/brand/royal-college/logo-ui.webp";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLang();
  const loginLabel = t("เข้าสู่ระบบ", "Member Login");
  const pathname = usePathname() ?? "";
  const topBandRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(false);

  // ส่วนของหน้าแรกที่กำลังดูอยู่ (เช่น "#news") — ขีดเมนูเลื่อนตามการเลื่อนหน้า
  const section = useSyncExternalStore(subscribeScroll, currentSection, () => "");

  const isActiveRoute = (item: NavItem) => {
    if (item.external) return false;
    if (item.href.startsWith("/#")) return pathname === "/" && section === item.href.slice(1);
    return item.href === "/"
      ? pathname === "/" && !section
      : pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  // ลิงก์ส่วนในหน้าแรกใช้ <a> ปกติ เพื่อให้เบราว์เซอร์เลื่อนไปและยิง hashchange ให้ขีดเมนูย้ายตาม
  const navLink = (
    item: NavItem,
    className: string,
    children: ReactNode,
    onNavigate?: () => void
  ) => {
    const active = isActiveRoute(item);
    if (item.href.startsWith("/#")) {
      return (
        <a
          key={item.href}
          href={item.href}
          aria-current={active ? "location" : undefined}
          onClick={onNavigate}
          className={className}
        >
          {children}
        </a>
      );
    }
    const goHome = (e: MouseEvent) => {
      onNavigate?.();
      if (item.href !== "/" || pathname !== "/") return;
      e.preventDefault();
      window.history.pushState(null, "", "/");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        onClick={goHome}
        className={className}
      >
        {children}
      </Link>
    );
  };

  useEffect(() => {
    if (!open) return;

    const dialogEl = dialogRef.current;
    const toggleBtn = toggleBtnRef.current;
    const targets = new Set<HTMLElement>();
    if (topBandRef.current) targets.add(topBandRef.current);
    document.querySelectorAll<HTMLElement>("main, footer").forEach((el) => {
      if (!dialogEl || (!dialogEl.contains(el) && !el.contains(dialogEl))) {
        targets.add(el);
      }
    });

    const saved = Array.from(targets).map((el) => ({
      el,
      inert: el.inert,
      ariaHidden: el.getAttribute("aria-hidden"),
    }));

    saved.forEach(({ el }) => {
      el.inert = true;
      el.setAttribute("aria-hidden", "true");
    });

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        restoreFocusRef.current = true;
        setOpen(false);
        return;
      }

      if (e.key === "Tab" && dialogEl) {
        const focusables = Array.from(
          dialogEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !dialogEl.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogEl.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      saved.forEach(({ el, inert, ariaHidden }) => {
        el.inert = inert;
        if (ariaHidden === null) {
          el.removeAttribute("aria-hidden");
        } else {
          el.setAttribute("aria-hidden", ariaHidden);
        }
      });
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false;
        toggleBtn?.focus();
      }
    };
  }, [open]);

  const closeMenuAndRestoreFocus = () => {
    restoreFocusRef.current = true;
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full sm:contents">
      <div ref={topBandRef} className="w-full bg-brand text-primary-foreground">
        <div className="flex min-h-[72px] w-full items-center justify-between gap-3 px-4 py-3 sm:min-h-0 sm:gap-4 sm:px-[30px] sm:py-[0.6rem] lg:px-16 lg:py-3">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
          >
            <Image
              src={LOGO_SRC}
              alt=""
              width={40}
              height={58}
              className="h-12 w-auto shrink-0 lg:h-[72px]"
              preload
            />
            <span className="min-w-0">
              <span className="block text-base leading-tight font-semibold sm:text-[1.15rem] sm:leading-7 lg:text-2xl lg:leading-8">
                {t(institutionInfo.nameTh, institutionInfo.nameEn)}
              </span>
              <span className="block text-xs leading-4 text-primary-foreground/90 sm:text-[0.72rem] lg:text-sm lg:leading-5">
                {t(institutionInfo.nameEn, institutionInfo.nameTh)}
              </span>
            </span>
          </Link>

          <div className="ml-auto flex shrink-0 items-center gap-3 sm:gap-6">
            {publicFeatures.languageSwitcher && <LanguageMenu lang={lang} onChange={setLang} />}
            {/* Login button — size per pharmacy-web-olive reference (44px tall, 2px white border, radius 12px) */}
            {publicFeatures.memberLogin && (
              <Link
                href={LOGIN_URL}
                className="hidden shrink-0 items-center whitespace-nowrap rounded-xl border-2 border-primary-foreground px-5 py-2 text-base font-medium text-primary-foreground shadow-landing-button transition hover:bg-card hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground sm:inline-flex"
              >
                {loginLabel}
              </Link>
            )}

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary-foreground/40 text-primary-foreground transition hover:bg-card/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground sm:hidden"
              aria-label={open ? t("ปิดเมนู", "Close menu") : t("เปิดเมนู", "Open menu")}
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
            >
              {open ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <nav
        aria-label="เมนูหลัก"
        className="sticky top-0 z-50 hidden w-full border-b border-border bg-card sm:block"
      >
        <div className="flex w-full items-center justify-between px-[30px] lg:justify-start lg:gap-2 lg:px-16">
          {NAV_LINKS.map((item) => {
            const active = isActiveRoute(item);
            const itemClass = `relative inline-flex items-center gap-1 whitespace-nowrap px-[0.2rem] py-[0.7rem] text-sm leading-5 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand lg:px-3 lg:py-4 ${
              active ? "text-brand" : "text-on-surface-variant hover:text-brand"
            }`;

            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={itemClass}
                >
                  <span>{t(item.label, item.labelEn)}</span>
                  <span className="sr-only"> (เปิดในแท็บใหม่)</span>
                </a>
              );
            }

            return navLink(
              item,
              itemClass,
              <>
                <span>{t(item.label, item.labelEn)}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-1 rounded-t bg-brand"
                  />
                )}
              </>
            );
          })}
        </div>
      </nav>

      {/* Mobile full-screen overlay menu matching reference (<=640px) with focus trap & inert background */}
      {open && (
        <div
          ref={dialogRef}
          id="mobile-nav-menu"
          role="dialog"
          aria-modal="true"
          aria-label="เมนูนำทางมือถือ"
          className="fixed inset-0 z-[1300] flex flex-col overflow-y-auto bg-brand px-5 pt-3 pb-6 text-primary-foreground sm:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
            >
              <Image
                src={LOGO_SRC}
                alt="ตราราชวิทยาลัยเภสัชกรรม"
                width={28}
                height={40}
                className="h-10 w-auto shrink-0"
              />
              <span className="truncate text-base font-semibold text-primary-foreground">
                {t(institutionInfo.nameTh, institutionInfo.nameEn)}
              </span>
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeMenuAndRestoreFocus}
              aria-label="ปิดเมนู"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-primary-foreground transition hover:bg-card/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="เมนูมือถือ" className="mt-3 flex flex-col">
            {NAV_LINKS.map((item) => {
              const active = isActiveRoute(item);
              const linkClass = `flex items-center justify-between border-b border-primary-foreground/45 py-[15.2px] text-[1.2rem] text-primary-foreground transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground ${
                active ? "font-semibold" : "font-medium"
              }`;

              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className={linkClass}
                  >
                    <span>{t(item.label, item.labelEn)}</span>
                    <span className="sr-only"> (เปิดในแท็บใหม่)</span>
                  </a>
                );
              }

              return navLink(item, linkClass, <span>{t(item.label, item.labelEn)}</span>, () =>
                setOpen(false)
              );
            })}
          </nav>

          {publicFeatures.memberLogin && (
            <Link
              href={LOGIN_URL}
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary-foreground px-5 py-2.5 text-base font-medium text-primary-foreground transition hover:bg-card hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
            >
              <LogIn className="h-5 w-5" aria-hidden="true" />
              {loginLabel}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}

const LANGS: { code: Lang; name: string; sub: string; short: string }[] = [
  { code: "th", name: "ภาษาไทย", sub: "Thai", short: "TH" },
  { code: "en", name: "English", sub: "อังกฤษ", short: "EN" },
];

// ปุ่มเลือกภาษาแบบดรอปดาวน์ ขนาดตาม pharmacycouncildemo.vercel.app
function LanguageMenu({ lang, onChange }: { lang: Lang; onChange: (lang: Lang) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionsId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={optionsId}
        aria-label={lang === "th" ? "เลือกภาษา (ภาษาไทย)" : "Choose language (English)"}
        className="inline-flex h-8 items-center gap-1.5 rounded px-2 py-1 text-base font-semibold text-primary-foreground transition hover:bg-card/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
      >
        <Globe className="size-5" strokeWidth={1.75} aria-hidden="true" />
        {lang.toUpperCase()}
        <ChevronDown
          className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div id={optionsId} hidden={!open} className="absolute top-full right-0 z-[60] mt-3 w-48 rounded-xl bg-card p-2 shadow-landing-card-hover">
          {LANGS.filter((item) => item.code === "th" || publicFeatures.englishLanguage).map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  onChange(item.code);
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-[0.9rem] transition focus-visible:outline-2 focus-visible:outline-brand ${
                  active
                    ? "bg-olive-150 text-brand"
                    : "text-on-surface-variant hover:bg-surface-container-low"
                }`}
              >
                <span className="flex flex-col leading-snug">
                  <span className="font-medium">{item.name}</span>
                  <span className="text-xs opacity-80">{item.sub}</span>
                </span>
                <span aria-hidden="true" className="text-xs font-semibold">{item.short}</span>
              </button>
            );
          })}
      </div>
    </div>
  );
}

const SECTION_HREFS = NAV_LINKS.filter((link) => link.href.startsWith("/#")).map((link) =>
  link.href.slice(1)
);

// ส่วนล่างสุดที่หัวของมันเลื่อนผ่านเส้น 30% ของจอแล้ว; เลื่อนจนสุดหน้า = ส่วนสุดท้าย
function currentSection() {
  const line = window.innerHeight * 0.3;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  let current = "";
  let currentTop = -Infinity;
  for (const href of SECTION_HREFS) {
    const top = document.querySelector(href)?.getBoundingClientRect().top;
    if (top === undefined || (top > line && !atBottom) || top <= currentTop) continue;
    current = href;
    currentTop = top;
  }
  return current;
}

function subscribeScroll(onChange: () => void) {
  const events = ["scroll", "resize", "hashchange", "popstate"] as const;
  events.forEach((name) => window.addEventListener(name, onChange, { passive: true }));
  return () => events.forEach((name) => window.removeEventListener(name, onChange));
}
