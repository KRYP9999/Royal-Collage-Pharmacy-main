export const ACTIVITY_CATEGORIES = [
  { id: "exam", label: "การสอบ" },
  { id: "meeting", label: "การประชุม" },
  { id: "training", label: "การฝึกอบรม" },
] as const;

export type ActivityCategory = (typeof ACTIVITY_CATEGORIES)[number]["id"];

export interface Meeting {
  id: string;
  title: string;
  place: string;
  startDate: string;
  endDate?: string;
  audiences: { label: string; active?: boolean }[];
  capacity: string;
  category: ActivityCategory;
  organizer: string;
  sample?: boolean;
  image: string;
}

// shortcut: กิจกรรมสมมติ (วันที่/จำนวนรับ) อิงประเภทหลักสูตรที่มีในระบบ — เปลี่ยนเป็นปฏิทินจริงของราชวิทยาลัยเมื่อได้รับ
const OFFICE = "ห้องประชุมราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย อาคารมหิตลาธิเบศร กระทรวงสาธารณสุข จังหวัดนนทบุรี";

export const MEETINGS: Meeting[] = [
  {
    id: "residency-entrance-2570",
    title: "สอบคัดเลือกเข้ารับการฝึกอบรมเภสัชกรประจำบ้าน (Residency) สาขาเภสัชบำบัด ประจำปีการฝึกอบรม 2570",
    place: OFFICE,
    startDate: "2027-01-15",
    endDate: "2027-01-16",
    audiences: [{ label: "บุคคลทั่วไป" }, { label: "เภสัชกร", active: true }],
    capacity: "120 คน",
    category: "exam",
    organizer: "วิทยาลัยเภสัชบำบัด",
    sample: true,
    image: "/images/meetings/meeting-1.jpg",
  },
  {
    id: "short-course-cpe-2570",
    title: "เปิดรับสมัครหลักสูตรระยะสั้น 4 เดือน (CPE) ของวิทยาลัยในกำกับราชวิทยาลัยเภสัชกรรม รุ่นปี 2570",
    place: "ฝึกอบรม ณ สถาบันฝึกอบรมที่ราชวิทยาลัยรับรอง",
    startDate: "2027-02-01",
    endDate: "2027-05-31",
    audiences: [{ label: "เภสัชกร", active: true }],
    capacity: "ตามที่แต่ละสถาบันกำหนด",
    category: "training",
    organizer: "ราชวิทยาลัย",
    sample: true,
    image: "/images/meetings/meeting-2.jpg",
  },
  {
    id: "approval-exam-2570",
    title: "การสอบเพื่อหนังสืออนุมัติแสดงความรู้ความชำนาญในการประกอบวิชาชีพเภสัชกรรม ประจำปี 2570",
    place: OFFICE,
    startDate: "2027-03-20",
    audiences: [{ label: "เภสัชกร", active: true }],
    capacity: "200 คน",
    category: "exam",
    organizer: "ราชวิทยาลัย",
    sample: true,
    image: "/images/meetings/meeting-3.jpg",
  },
];
