import type { Metadata } from "next";
import { PublicDirectory, PublicSubpage } from "@/roles/shared/features/landing/papc/PublicSubpage";

export const metadata: Metadata = {
  title: "ฝึกอบรม | ราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย",
  description: "ข้อมูลวิทยาลัยในกำกับ ประกาศ และเอกสารการฝึกอบรมของราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย",
};

const trainingLinks = [
  {
    title: "วิทยาลัยในกำกับ",
    description: "ดูรายชื่อวิทยาลัยเฉพาะทางของราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย",
    href: "/#colleges",
  },
  {
    title: "เอกสารดาวน์โหลด",
    description: "ดูเอกสารและแบบฟอร์มที่เผยแพร่บนเว็บไซต์ราชวิทยาลัย",
    href: "/announcements",
  },
  {
    title: "ประกาศทางการของราชวิทยาลัย",
    description: "ติดตามประกาศเกี่ยวกับการฝึกอบรมและประกาศอื่น ๆ จากหน้าราชวิทยาลัยบนเว็บไซต์สภาเภสัชกรรม",
    href: "https://pharmacycouncil.org/index.php?option=content&menuid=113",
    external: true,
  },
];

export default function TrainingPage() {
  return (
    <PublicSubpage title="ฝึกอบรม" description="ดูข้อมูลวิทยาลัยในกำกับและติดตามประกาศทางการเกี่ยวกับการฝึกอบรม">
      <PublicDirectory title="ข้อมูลการฝึกอบรม" items={trainingLinks} />
    </PublicSubpage>
  );
}
