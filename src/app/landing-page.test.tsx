import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HeroBanner } from "@/roles/shared/features/landing/papc/HeroBanner";
import { SidebarTabsSection } from "@/roles/shared/features/landing/papc/SidebarTabsSection";

import HomePage from "./page";
import ContactPage from "./contact/page";
import LawsPage from "./laws/page";
import ServicePage from "./service/page";
import TrainingPage from "./training/page";

describe("public landing page", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("shows the Royal College identity and restores member login without e-services or applications", () => {
    const { container } = render(<HomePage />);

    expect(screen.getAllByText("ราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย").length).toBeGreaterThan(0);
    expect(screen.getAllByText("The Royal College of Pharmacy of Thailand").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /^เข้าสู่ระบบ/ }).getAttribute("href")).toBe("/login");
    expect(container.querySelector('a[href="/#e-service"], a[href^="/admission"]')).toBeNull();
    expect(container.querySelector("#e-service")).toBeNull();
    expect(screen.queryByText("สมัครร้านยาคุณภาพ")).toBeNull();
  });

  it("keeps the public pages in Thai even when English was previously selected", () => {
    window.localStorage.setItem("landing-lang", "en");
    render(<HomePage />);

    expect(document.documentElement.lang).toBe("th");
    const languageMenu = screen.getByRole("button", { name: "เลือกภาษา (ภาษาไทย)" });
    fireEvent.click(languageMenu);
    const option = screen.getByRole("button", { name: /^ภาษาไทย/ });
    expect(option.getAttribute("aria-pressed")).toBe("true");
    expect(screen.queryByRole("button", { name: /English/ })).toBeNull();
    fireEvent.click(option);
    expect(languageMenu.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByRole("heading", { name: "วิทยาลัยเฉพาะทาง" })).toBeTruthy();
    expect(window.localStorage.getItem("landing-lang")).toBe("en");
  });

  it("links the public navigation to existing sections and the news listing", () => {
    render(<HomePage />);
    const nav = within(screen.getByRole("navigation", { name: "เมนูหลัก" }));

    expect(nav.getByRole("link", { name: "หน้าแรก" }).getAttribute("href")).toBe("/");
    expect(screen.queryByRole("link", { name: "เกี่ยวกับราชวิทยาลัย" })).toBeNull();
    expect(nav.getByRole("link", { name: "วิทยาลัย" }).getAttribute("href")).toBe("/#colleges");
    expect(nav.getByRole("link", { name: "ข่าวสาร" }).getAttribute("href")).toBe("/news");
    expect(nav.getByRole("link", { name: "งานบริการ" }).getAttribute("href")).toBe("/service");
    expect(nav.getByRole("link", { name: "ฝึกอบรม" }).getAttribute("href")).toBe("/training");
    expect(nav.getByRole("link", { name: "กฎหมาย" }).getAttribute("href")).toBe("/laws");
    expect(screen.queryByRole("heading", { name: "กฎหมายที่เกี่ยวข้อง" })).toBeNull();
  });

  it("restores member login in the mobile menu while still hiding e-services", () => {
    render(<HomePage />);
    fireEvent.click(screen.getByRole("button", { name: "เปิดเมนู" }));

    const menu = within(screen.getByRole("dialog", { name: "เมนูนำทางมือถือ" }));
    expect(menu.getByRole("link", { name: "ข่าวสาร" })).toBeTruthy();
    expect(menu.getByRole("link", { name: /^เข้าสู่ระบบ/ }).getAttribute("href")).toBe("/login");
    expect(menu.getByRole("link", { name: "งานบริการ" }).getAttribute("href")).toBe("/service");
    expect(menu.getByRole("link", { name: "กฎหมาย" }).getAttribute("href")).toBe("/laws");
    expect(menu.queryByRole("link", { name: /งานบริการออนไลน์/ })).toBeNull();
  });

  it("keeps the training slide informational instead of linking to applications", () => {
    render(<HomePage />);
    fireEvent.click(screen.getByRole("button", { name: /ไปยังสไลด์ที่ 2/ }));

    const slide = within(screen.getByRole("group", { name: "สไลด์ที่ 2 จาก 5" }));
    expect(slide.getByRole("heading", { name: /การฝึกอบรม/ })).toBeTruthy();
    expect(slide.queryByRole("link")).toBeNull();
  });

  it("supports five banner slides, autoplay, pausing and wraparound", () => {
    vi.useFakeTimers();
    render(<HeroBanner />);
    const dots = within(screen.getByRole("group", { name: "เลือกสไลด์แบนเนอร์" })).getAllByRole("button");

    expect(dots).toHaveLength(5);
    act(() => vi.advanceTimersByTime(5000));
    expect(dots[1].getAttribute("aria-current")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "หยุดเลื่อนอัตโนมัติ" }));
    act(() => vi.advanceTimersByTime(5000));
    expect(dots[1].getAttribute("aria-current")).toBe("true");

    fireEvent.click(dots[4]);
    expect(screen.getByRole("group", { name: "สไลด์ที่ 5 จาก 5" }).textContent).not.toContain("7 แห่ง");
    expect(screen.queryByRole("button", { name: "ภาพถัดไป" })).toBeNull();
    expect(screen.queryByRole("button", { name: "ภาพก่อนหน้า" })).toBeNull();
    fireEvent.keyDown(dots[4], { key: "ArrowRight" });
    expect(dots[0].getAttribute("aria-current")).toBe("true");
  });

  it("shows nine college cards, keeping the original links in the council's order", () => {
    render(<HomePage />);
    const colleges = within(screen.getByRole("region", { name: "วิทยาลัยเฉพาะทาง" }));
    const cards = colleges.getAllByRole("listitem");
    expect(cards).toHaveLength(9);
    expect(within(cards[7]).getByText("วิทยาลัยเภสัชกรรมปฐมภูมิ")).toBeTruthy();
    expect(within(cards[8]).getByText("วิทยาลัยเภสัชกรรมยาเพื่อการบำบัดรักษาขั้นสูง")).toBeTruthy();
    expect(cards.slice(-2).every((card) => !card.querySelector("a"))).toBe(true);
    expect(colleges.getAllByRole("link").map((link) => new URL(link.getAttribute("href")!).searchParams.get("menuid")))
      .toEqual(["41", "62", "95", "96", "97", "98", "112"]);
    expect(screen.queryByRole("heading", { name: /สายงานวิชาชีพเภสัชกร/ })).toBeNull();
  });

  it("limits homepage news to six cards with widescreen images and labels demo entries", () => {
    render(<HomePage />);
    const news = within(screen.getByRole("region", { name: "ข่าวสาร" }));
    expect(news.getAllByRole("heading", { level: 3 })).toHaveLength(6);
    expect(news.getAllByRole("img").every((image) => image.parentElement?.classList.contains("aspect-video"))).toBe(true);
    expect(news.getAllByText("ข้อมูลตัวอย่าง")).toHaveLength(6);
    expect(news.getByRole("link", { name: "ดูทั้งหมด" }).getAttribute("href")).toBe("/news");
  });

  it("filters Royal College activities by type, shows Buddhist years and labels sample events", () => {
    render(<HomePage />);
    const section = within(screen.getByRole("region", { name: "กิจกรรมราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย" }));
    const filters = within(section.getByRole("group", { name: "กรองประเภทกิจกรรม" }));
    const select = (name: string) => fireEvent.click(filters.getByRole("button", { name }));

    expect(section.getAllByRole("article")).toHaveLength(3);
    expect(section.getAllByText("พ.ศ. 2570")).toHaveLength(3);
    expect(section.getAllByText("ข้อมูลตัวอย่าง")).toHaveLength(3);
    expect(section.queryByRole("link")).toBeNull();

    select("การสอบ");
    expect(filters.getByRole("button", { name: "การสอบ", pressed: true })).toBeTruthy();
    expect(section.getAllByRole("article")).toHaveLength(2);
    expect(section.queryByRole("heading", { name: /หลักสูตรระยะสั้น/ })).toBeNull();

    select("การฝึกอบรม");
    expect(section.getAllByRole("article")).toHaveLength(1);
    expect(section.getByRole("heading", { name: /หลักสูตรระยะสั้น/ })).toBeTruthy();

    select("การประชุม");
    expect(section.queryAllByRole("article")).toHaveLength(0);
    expect(section.getByText("ยังไม่มีกิจกรรมในหมวดนี้")).toBeTruthy();

    select("ทั้งหมด");
    expect(section.getAllByRole("article")).toHaveLength(3);
  });

  it("restores the full history after the banner without the removed preview card", () => {
    render(<HomePage />);
    const history = within(screen.getByRole("tabpanel", { name: "ประวัติราชวิทยาลัย" }));
    expect(history.getByRole("heading", { name: "ประวัติราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย" })).toBeTruthy();
    expect(history.getByRole("heading", { name: "จุดเริ่มต้นของวิชาชีพเภสัชกรรมไทย" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "อ่านประวัติราชวิทยาลัย" })).toBeNull();
  });

  it("keeps the widescreen video in the history section", () => {
    render(<HomePage />);

    const video = screen.getByLabelText("วีดิทัศน์ประวัติราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย");
    expect(video.querySelector("source")?.getAttribute("src")).toBe("/videos/rcp-history-vtr.mp4");
    expect(video.getAttribute("poster")).toBe("/videos/rcp-history-vtr-poster.jpg");
    expect(video.classList.contains("aspect-video")).toBe(true);
  });

  it("shows the five about topics and switches tabs without changing the URL fragment", () => {
    render(<SidebarTabsSection />);
    const topics = within(screen.getByRole("tablist", { name: "หัวข้อข้อมูลราชวิทยาลัย" }));
    const tabs = topics.getAllByRole("tab");
    expect(tabs.map((tab) => tab.textContent)).toEqual([
      "ประวัติราชวิทยาลัย", "วิสัยทัศน์และพันธกิจ", "คณะกรรมการบริหาร", "ตราสัญลักษณ์", "วิทยาลัย",
    ]);
    const history = within(screen.getByRole("tabpanel", { name: "ประวัติราชวิทยาลัย" }));
    expect(history.getByLabelText("วีดิทัศน์ประวัติราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย")).toBeTruthy();
    expect(history.queryByRole("heading", { name: "การจัดตั้งสำนักงานราชวิทยาลัย" })).toBeNull();
    expect(history.queryByRole("img", { name: /ตราสัญลักษณ์/ })).toBeNull();

    const oldHash = window.location.hash;
    fireEvent.keyDown(tabs[0], { key: "ArrowDown" });
    expect(document.activeElement).toBe(tabs[1]);
    expect(window.location.hash).toBe(oldHash);
    const mission = within(screen.getByRole("tabpanel", { name: "วิสัยทัศน์และพันธกิจ" }));
    expect(mission.getAllByRole("listitem")).toHaveLength(14);
    expect(mission.getByRole("link", { name: /อ่านต้นฉบับข้อบังคับ/ }).getAttribute("href")).toContain("pharmacycouncil.org");
    expect(mission.queryByText(/เป็นองค์กรหลักในการรับรองมาตรฐานร้านยา/)).toBeNull();

    fireEvent.click(tabs[3]);
    expect(within(screen.getByRole("tabpanel", { name: "ตราสัญลักษณ์" })).getByRole("img")).toBeTruthy();
    fireEvent.click(tabs[4]);
    const collegeTab = within(screen.getByRole("tabpanel", { name: "วิทยาลัย" }));
    expect(collegeTab.getByRole("heading", { name: "วิทยาลัยภายใต้ราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย" })).toBeTruthy();
    expect(collegeTab.getAllByRole("listitem")).toHaveLength(9);
    expect(collegeTab.getByText("วิทยาลัยเภสัชกรรมปฐมภูมิ")).toBeTruthy();
    expect(collegeTab.getByText("วิทยาลัยเภสัชกรรมยาเพื่อการบำบัดรักษาขั้นสูง")).toBeTruthy();
    expect(collegeTab.getByText("วิทยาลัยเภสัชบำบัด")).toBeTruthy();
    expect(collegeTab.queryByRole("link")).toBeNull();
  });

  it("shows all committee members without biography buttons or dialogs", () => {
    render(<SidebarTabsSection />);
    fireEvent.click(screen.getByRole("tab", { name: "คณะกรรมการบริหาร" }));
    const committee = within(screen.getByRole("tabpanel", { name: "คณะกรรมการบริหาร" }));
    const cards = committee.getAllByRole("article");
    expect(cards).toHaveLength(19);
    expect(within(cards[0]).getByText("ประธานราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย")).toBeTruthy();
    expect(committee.getAllByRole("img")).toHaveLength(19);
    expect(committee.queryByRole("button", { name: /ดูประวัติ/ })).toBeNull();
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(cards.slice(-3).every((card) => card.parentElement === cards.at(-1)?.parentElement)).toBe(true);
    expect(cards.at(-1)?.parentElement?.children).toHaveLength(3);
  });

  it("keeps the contact page free of links to the hidden e-services", () => {
    const { container } = render(<ContactPage />);
    expect(container.querySelector('a[href="/#e-service"]')).toBeNull();
    expect(screen.getByRole("link", { name: "ประกาศและเอกสารดาวน์โหลด" })).toBeTruthy();
  });

  it("shows public services without member services", () => {
    render(<ServicePage />);
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("heading", { name: "บริการประชาชน" })).toBeTruthy();
    expect(main.getAllByRole("link", { name: /เปิดในแท็บใหม่/ })).toHaveLength(4);
    expect(main.queryByRole("heading", { name: "บริการสมาชิก" })).toBeNull();
  });

  it("links to official training information without opening the application system", () => {
    const { container } = render(<TrainingPage />);
    expect(screen.getByRole("heading", { name: "ฝึกอบรม", level: 1 })).toBeTruthy();
    expect(screen.getByRole("link", { name: /ประกาศทางการของราชวิทยาลัย/ })
      .getAttribute("href")).toContain("pharmacycouncil.org");
    expect(container.querySelector('a[href^="/admission"]')).toBeNull();
  });

  it("lists the Royal College regulation instead of the sample pharmacy accreditation document", () => {
    render(<LawsPage />);
    expect(screen.getByRole("heading", { name: "กฎหมาย", level: 1 })).toBeTruthy();
    expect(screen.getByRole("link", { name: /ข้อบังคับสภาเภสัชกรรม ว่าด้วยราชวิทยาลัย.*2567/ })
      .getAttribute("href")).toMatch(/^https:\/\/pharmacycouncil\.org\/.*\.pdf$/);
    expect(screen.queryByRole("link", { name: /ว่าด้วยการรับรองร้านยาคุณภาพ/ })).toBeNull();
  });

  // หน้าแรกเปลี่ยนเป็นโครงแบบ PAPC แล้ว ข้อมูลในแต่ละส่วนยังเป็นของ PAPC — เปิดเทสต์สองตัวนี้คืนเมื่อใส่ข้อมูลราชวิทยาลัย
  it.skip("renders announcement categories from the public announcement board", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { name: "ข่าวสารและประกาศ" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "ประกาศรับสมัคร" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "ประกาศรายชื่อผู้มีสิทธิ์สอบ" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "ประกาศผลสอบ" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "ประกาศรับรองรายชื่อผู้ผ่านการฝึกอบรม" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "เอกสารดาวน์โหลด" })).toBeTruthy();
  });

  it.skip("lists the education committee and all seven specialised colleges", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { name: /คณะกรรมการการศึกษาและวิทยาลัยเฉพาะทาง 7 แห่ง/ })).toBeTruthy();
    expect(screen.getByText("วิทยาลัยเภสัชบำบัดแห่งประเทศไทย")).toBeTruthy();
    expect(screen.getByText("วิทยาลัยเภสัชพันธุศาสตร์และเภสัชกรรมแม่นยำ")).toBeTruthy();
  });
});
