import type { Metadata } from "next";
import { PublicDirectory, PublicSubpage } from "@/roles/shared/features/landing/papc/PublicSubpage";

export const metadata: Metadata = {
  title: "งานบริการ | ราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย",
  description: "ช่องทางบริการประชาชนของสภาเภสัชกรรม",
};

const services = [
  {
    title: "ร้องเรียนจรรยาบรรณ",
    description: "ยื่นเรื่องร้องเรียนเกี่ยวกับการประกอบวิชาชีพเภสัชกรรม",
    href: "https://law.pharmacycouncil.org/complaint",
    external: true,
  },
  {
    title: "ตรวจสอบคำร้อง",
    description: "ติดตามสถานะเรื่องร้องเรียนที่ยื่นไว้กับสภาเภสัชกรรม",
    href: "https://law.pharmacycouncil.org/tracking",
    external: true,
  },
  {
    title: "แจ้งเบาะแสร้านยาแขวนป้าย",
    description: "แจ้งเบาะแสร้านยาที่อาจไม่ปฏิบัติตามมาตรฐาน",
    href: "https://law.pharmacycouncil.org/tip-report",
    external: true,
  },
  {
    title: "โครงการสำหรับประชาชน",
    description: "ดูกิจกรรมและโครงการด้านสุขภาพบนเว็บไซต์สภาเภสัชกรรม",
    href: "https://web.pharmacycouncil.org/service/public-project",
    external: true,
  },
];

export default function ServicePage() {
  return (
    <PublicSubpage title="งานบริการ" description="รวมช่องทางบริการประชาชน โดยแต่ละรายการจะพาไปยังระบบของสภาเภสัชกรรม">
      <PublicDirectory title="บริการประชาชน" items={services} />
    </PublicSubpage>
  );
}
