export interface LawItem {
  year: number;
  title: string;
  url: string;
}

export interface LawCategory {
  name: string;
  items: LawItem[];
}

export const ROYAL_COLLEGE_REGULATION_URL = "https://pharmacycouncil.org/share/file/file_7457.32.ข้อบังคับสภาเภสัชกรรมว่าด้วยราชวิทยาลัยเภสัชกรรมฯพ.ศ.2567.pdf";

export const LAW_CATEGORIES: [LawCategory, ...LawCategory[]] = [
  {
    name: "ข้อบังคับสภาเภสัชกรรม",
    items: [
      {
        year: 2567,
        title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย พ.ศ. 2567",
        // เอกสารแนบจากหน้าประกาศสภาเภสัชกรรม รายการที่ 3626
        url: ROYAL_COLLEGE_REGULATION_URL,
      },
    ],
  },
];
