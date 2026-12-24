import type { Metadata } from "next";
import { DocumentLibrarySection } from "@/roles/shared/features/landing/papc/DocumentLibrarySection";
import { PublicSubpage } from "@/roles/shared/features/landing/papc/PublicSubpage";

export const metadata: Metadata = {
  title: "กฎหมาย | ราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย",
  description: "ข้อบังคับที่เกี่ยวข้องกับราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย",
};

export default function LawsPage() {
  return (
    <PublicSubpage title="กฎหมาย" description="ข้อบังคับที่เกี่ยวข้องกับราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย พร้อมลิงก์ไปยังเอกสารต้นฉบับ">
      <DocumentLibrarySection />
    </PublicSubpage>
  );
}
