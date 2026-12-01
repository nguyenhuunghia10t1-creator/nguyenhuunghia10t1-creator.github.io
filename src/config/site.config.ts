export interface TeamMember {
  name: string;
  mssv: string;
  blocks: string;
  role: string;
}

export interface SceneMeta {
  id: string;
  index: number;
  shortLabel: string;
  chapterTitle: string;
  bmcCodes: string[];
  speaker: string;
  nextSpeaker: string;
  theme: 'cream' | 'slate' | 'sage';
}

export const siteConfig = {
  projectName: 'SmartBMS-AI',
  productBadge: '48V–40A',
  productCode: 'SmartBMS Core 48V–40A · App Tiếng Việt',
  course: 'Khởi nghiệp và Đổi mới sáng tạo',
  classGroup: 'Lớp 22PFIEV2 · Nhóm 1',
  university: 'Trường ĐH Bách khoa – ĐH Đà Nẵng (DUT)',
  instructor: 'TS. Nguyễn Quang Như Quỳnh',
  /**
   * Để chuỗi rỗng "" sẽ tự động lấy đúng tên miền đang truy cập (window.location.origin) khi deploy.
   * Nếu muốn khóa cứng mã QR trỏ về tên miền riêng ngay cả khi mở offline, điền ví dụ: "https://verdefsoft.me/Nhom1-BMC/"
   */
  publicUrl: '',
  hasDemoVideo: false,
  team: [
    { name: 'Trịnh Quang Khải', mssv: '123220106', blocks: 'Khối 1 · CS', role: 'Phân khúc Khách hàng & Quy mô thị trường' },
    { name: 'Lê Thanh Lâm', mssv: '123220110', blocks: 'Khối 2 · VP', role: 'Giải pháp Giá trị (Value Propositions)' },
    { name: 'Nguyễn Trường Thịnh', mssv: '123220126', blocks: 'Khối 3–4 · CH · CR', role: 'Kênh tiếp cận B2B & Quan hệ Khách hàng' },
    { name: 'Phạm Trà Đình Bảo', mssv: '123220087', blocks: 'Khối 5 · R$', role: 'Dòng Doanh thu & Định giá B2B' },
    { name: 'Nguyễn Quang Trường', mssv: '123220131', blocks: 'Khối 6–7 · KA · KR', role: 'Hoạt động R&D, QC 100% & Nguồn lực chính' },
    { name: 'Nguyễn Hữu Nghĩa', mssv: '123220115', blocks: 'Khối 8 · KP', role: 'Hệ sinh thái Đối tác & Chiến lược Make-vs-Buy' },
    { name: 'Đoàn Anh Khoa', mssv: '123220108', blocks: 'Khối 9 · C$', role: 'Cấu trúc Chi phí, Hòa vốn & Vốn mồi' },
  ] as TeamMember[],
  scenes: [
    {
      id: 'hero',
      index: 0,
      shortLabel: 'Mở màn',
      chapterTitle: 'Ra mắt SmartBMS-AI & QR',
      bmcCodes: ['INTRO'],
      speaker: 'Nhóm 1 · 22PFIEV2',
      nextSpeaker: 'Trịnh Quang Khải (Khối 1 · CS)',
      theme: 'cream',
    },
    {
      id: 'spine',
      index: 1,
      shortLabel: 'Vấn đề',
      chapterTitle: 'Nỗi đau Xưởng pin 2026',
      bmcCodes: ['PAIN'],
      speaker: 'Trịnh Quang Khải (Khối 1 · CS)',
      nextSpeaker: 'Trịnh Quang Khải (Phân khúc CS)',
      theme: 'slate',
    },
    {
      id: 'cs',
      index: 2,
      shortLabel: 'CS · Khải',
      chapterTitle: 'Khối 1 · Phân khúc & Thị trường',
      bmcCodes: ['CS'],
      speaker: 'Trịnh Quang Khải (Khối 1 · CS)',
      nextSpeaker: 'Lê Thanh Lâm (Khối 2 · VP)',
      theme: 'cream',
    },
    {
      id: 'vp',
      index: 3,
      shortLabel: 'VP · Lâm',
      chapterTitle: 'Khối 2 · Giải pháp Giá trị',
      bmcCodes: ['VP'],
      speaker: 'Lê Thanh Lâm (Khối 2 · VP)',
      nextSpeaker: 'Nguyễn Trường Thịnh (Khối 3 · CH)',
      theme: 'sage',
    },
    {
      id: 'ch',
      index: 4,
      shortLabel: 'CH · Thịnh',
      chapterTitle: 'Khối 3 · Kênh phân phối B2B',
      bmcCodes: ['CH'],
      speaker: 'Nguyễn Trường Thịnh (Khối 3 · CH)',
      nextSpeaker: 'Nguyễn Trường Thịnh (Khối 4 · CR)',
      theme: 'cream',
    },
    {
      id: 'cr',
      index: 5,
      shortLabel: 'CR · Thịnh',
      chapterTitle: 'Khối 4 · Quan hệ & Bảo hành 3 tầng',
      bmcCodes: ['CR'],
      speaker: 'Nguyễn Trường Thịnh (Khối 4 · CR)',
      nextSpeaker: 'Phạm Trà Đình Bảo (Khối 5 · R$)',
      theme: 'sage',
    },
    {
      id: 'revenue',
      index: 6,
      shortLabel: 'R$ · Bảo',
      chapterTitle: 'Khối 5 · Doanh thu & Định giá',
      bmcCodes: ['R$'],
      speaker: 'Phạm Trà Đình Bảo (Khối 5 · R$)',
      nextSpeaker: 'Nguyễn Quang Trường (Khối 6–7 · KA · KR)',
      theme: 'slate',
    },
    {
      id: 'ka-kr',
      index: 7,
      shortLabel: 'KA/KR · Trường',
      chapterTitle: 'Khối 6–7 · Hoạt động & Nguồn lực',
      bmcCodes: ['KA', 'KR'],
      speaker: 'Nguyễn Quang Trường (Khối 6–7 · KA · KR)',
      nextSpeaker: 'Nguyễn Hữu Nghĩa (Khối 8 · KP)',
      theme: 'cream',
    },
    {
      id: 'kp',
      index: 8,
      shortLabel: 'KP · Nghĩa',
      chapterTitle: 'Khối 8 · Hệ sinh thái Đối tác',
      bmcCodes: ['KP'],
      speaker: 'Nguyễn Hữu Nghĩa (Khối 8 · KP)',
      nextSpeaker: 'Đoàn Anh Khoa (Khối 9 · C$)',
      theme: 'sage',
    },
    {
      id: 'cost',
      index: 9,
      shortLabel: 'C$ · Khoa',
      chapterTitle: 'Khối 9 · Chi phí, Hòa vốn & Vốn mồi',
      bmcCodes: ['C$'],
      speaker: 'Đoàn Anh Khoa (Khối 9 · C$)',
      nextSpeaker: 'Tổng thể 9 khối BMC',
      theme: 'slate',
    },
    {
      id: 'bmc',
      index: 10,
      shortLabel: '9 khối BMC',
      chapterTitle: 'Tổng thể 9 khối BMC',
      bmcCodes: ['BMC'],
      speaker: 'Nhóm 1 · Hợp nhất Mô hình',
      nextSpeaker: 'Đội ngũ Nhóm 1',
      theme: 'cream',
    },
    {
      id: 'closing',
      index: 11,
      shortLabel: 'Đội ngũ',
      chapterTitle: 'Đội ngũ Nhóm 1 · 22PFIEV2',
      bmcCodes: ['TEAM'],
      speaker: 'Nhóm 1 · 22PFIEV2',
      nextSpeaker: 'Quay lại đầu trang',
      theme: 'slate',
    },
  ] as SceneMeta[],
};
