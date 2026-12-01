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
   * Nếu muốn khóa cứng mã QR trỏ về tên miền riêng ngay cả khi mở offline, điền ví dụ: "https://smartbms-ai.vn"
   */
  publicUrl: '',
  /**
   * Đổi thành true sau khi bạn chép file video demo thật vào public/media/demo.mp4
   */
  hasDemoVideo: false,
  team: [
    { name: 'Nguyễn Hữu Nghĩa', mssv: '123220115', blocks: 'CS', role: 'Phân khúc Khách hàng & Hợp nhất dữ liệu' },
    { name: 'Lê Thanh Lâm', mssv: '123220110', blocks: 'VP', role: 'Giải pháp Giá trị & Đối chiếu đối thủ' },
    { name: 'Nguyễn Trường Thịnh', mssv: '123220126', blocks: 'CH · CR', role: 'Kênh tiếp cận B2B & Quan hệ Khách hàng' },
    { name: 'Phạm Trà Đình Bảo', mssv: '123220087', blocks: 'R$', role: 'Dòng Doanh thu & Định giá B2B' },
    { name: 'Trịnh Quang Khải', mssv: '123220106', blocks: 'KR · KP', role: 'Nguồn lực chính & Hệ sinh thái Đối tác' },
    { name: 'Nguyễn Quang Trường', mssv: '123220131', blocks: 'KA', role: 'Hoạt động R&D, Lộ trình 5 bước & QC' },
    { name: 'Đoàn Anh Khoa', mssv: '123220108', blocks: 'C$', role: 'Cấu trúc Chi phí, Hòa vốn & Vốn mồi' },
  ] as TeamMember[],
  scenes: [
    {
      id: 'hero',
      index: 0,
      shortLabel: 'Mở màn',
      chapterTitle: 'Ra mắt SmartBMS-AI & QR',
      bmcCodes: ['INTRO'],
      speaker: 'Nhóm 1 · 22PFIEV2',
      nextSpeaker: 'Nguyễn Hữu Nghĩa (CS)',
      theme: 'cream',
    },
    {
      id: 'spine',
      index: 1,
      shortLabel: 'Vấn đề',
      chapterTitle: 'Nỗi đau Xưởng pin 2026',
      bmcCodes: ['PAIN'],
      speaker: 'Nguyễn Hữu Nghĩa (CS)',
      nextSpeaker: 'Nguyễn Hữu Nghĩa (Thị trường CS)',
      theme: 'slate',
    },
    {
      id: 'cs',
      index: 2,
      shortLabel: '01 · CS',
      chapterTitle: 'Phân khúc & Thị trường',
      bmcCodes: ['CS'],
      speaker: 'Nguyễn Hữu Nghĩa (CS)',
      nextSpeaker: 'Lê Thanh Lâm (VP)',
      theme: 'cream',
    },
    {
      id: 'vp',
      index: 3,
      shortLabel: '02 · VP',
      chapterTitle: 'SmartBMS Core & Đối thủ',
      bmcCodes: ['VP'],
      speaker: 'Lê Thanh Lâm (VP)',
      nextSpeaker: 'Lê Thanh Lâm (Demo & ROI)',
      theme: 'cream',
    },
    {
      id: 'workflow',
      index: 4,
      shortLabel: '03 · Demo',
      chapterTitle: 'Luồng xưởng, AI Guard & ROI',
      bmcCodes: ['VP', 'DEMO'],
      speaker: 'Lê Thanh Lâm (VP)',
      nextSpeaker: 'Nguyễn Trường Thịnh (CH & CR)',
      theme: 'sage',
    },
    {
      id: 'gtm',
      index: 5,
      shortLabel: '04 · CH/CR',
      chapterTitle: 'Kênh B2B & Bảo hành 3 tầng',
      bmcCodes: ['CH', 'CR'],
      speaker: 'Nguyễn Trường Thịnh (CH · CR)',
      nextSpeaker: 'Phạm Trà Đình Bảo (R$)',
      theme: 'cream',
    },
    {
      id: 'revenue',
      index: 6,
      shortLabel: '05 · R$',
      chapterTitle: 'Doanh thu 4 năm & Định giá',
      bmcCodes: ['R$'],
      speaker: 'Phạm Trà Đình Bảo (R$)',
      nextSpeaker: 'Khải (KR/KP) & Trường (KA)',
      theme: 'slate',
    },
    {
      id: 'ops',
      index: 7,
      shortLabel: '06 · Ops',
      chapterTitle: 'Nguồn lực, QC & Đối tác',
      bmcCodes: ['KR', 'KA', 'KP'],
      speaker: 'T. Q. Khải & N. Q. Trường',
      nextSpeaker: 'Đoàn Anh Khoa (C$)',
      theme: 'cream',
    },
    {
      id: 'cost',
      index: 8,
      shortLabel: '07 · C$',
      chapterTitle: 'Chi phí, Hòa vốn & Stress Test',
      bmcCodes: ['C$'],
      speaker: 'Đoàn Anh Khoa (C$ · #7)',
      nextSpeaker: 'Kiểm chứng An toàn & Cổng Gate',
      theme: 'slate',
    },
    {
      id: 'validation',
      index: 9,
      shortLabel: '08 · Gate',
      chapterTitle: 'Minh bạch, Stage-Gate & Pivot',
      bmcCodes: ['E3', 'GATE'],
      speaker: 'Nhóm 1 · Quản trị Rủi ro',
      nextSpeaker: 'Tổng thể 9 khối BMC',
      theme: 'sage',
    },
    {
      id: 'bmc',
      index: 10,
      shortLabel: '09 · BMC',
      chapterTitle: 'Tổng thể 9 khối BMC',
      bmcCodes: ['BMC'],
      speaker: 'Nhóm 1 · Hợp nhất Mô hình',
      nextSpeaker: 'Đội ngũ & Phản biện Q&A',
      theme: 'cream',
    },
    {
      id: 'closing',
      index: 11,
      shortLabel: '10 · Q&A',
      chapterTitle: 'Đội ngũ & Kho Phản biện',
      bmcCodes: ['Q&A'],
      speaker: 'Nhóm 1 · Sẵn sàng Phản biện',
      nextSpeaker: 'Mở Kho Minh chứng (phím Q)',
      theme: 'slate',
    },
  ] as SceneMeta[],
};
