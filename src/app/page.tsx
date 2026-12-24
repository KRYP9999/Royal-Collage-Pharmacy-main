import type { Metadata } from "next";

import { CollegesSection } from "@/roles/shared/features/landing/papc/CollegesSection";
import { EServiceSection } from "@/roles/shared/features/landing/papc/EServiceSection";
import { Footer } from "@/roles/shared/features/landing/papc/Footer";
import { HeroBanner } from "@/roles/shared/features/landing/papc/HeroBanner";
import { LanguageProvider } from "@/roles/shared/features/landing/papc/LanguageProvider";
import { Navbar } from "@/roles/shared/features/landing/papc/Navbar";
import { NewsSection } from "@/roles/shared/features/landing/papc/NewsSection";
import { OfficeMeetingsSection } from "@/roles/shared/features/landing/papc/OfficeMeetingsSection";
import { SidebarTabsSection } from "@/roles/shared/features/landing/papc/SidebarTabsSection";
import { publicFeatures } from "@/roles/shared/features/landing/papc/public-features";

export const metadata: Metadata = {
  title: "ราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย (PCOR)",
  description:
    "ราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย — ประกาศรับสมัคร ผลสอบ ประกาศรับรองผลการฝึกอบรม เอกสารดาวน์โหลด และวิทยาลัยเฉพาะทาง",
};

// หน้าตาและโครงหน้าถอดจาก github.com/BunyawatCharnwechsart/papc-pharmacy-web — ข้อมูลในแต่ละส่วนยังเป็นของ PAPC รอเปลี่ยนเป็นของราชวิทยาลัย
export default function HomePage() {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col bg-surface-container-low text-secondary-foreground antialiased">
        <Navbar />
        <main className="flex-1">
          <HeroBanner />
          <SidebarTabsSection />
          {publicFeatures.eService && <EServiceSection />}
          <CollegesSection />
          <OfficeMeetingsSection />
          <NewsSection showViewAll />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
