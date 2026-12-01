import React, { useState } from 'react';
import { Cpu, Factory, Wrench } from 'lucide-react';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const RD_STAGES = [
  { s: '01', name: 'Baseline 1S1P', note: 'Khép kín log UT-01..04 PBL5' },
  { s: '02', name: 'Xác nhận 2S1P', note: 'Đo Vcell/Vpack & 2 kênh nhiệt' },
  { s: '03', name: 'Thiết kế 13S–16S', note: 'TI BQ76952 + 8 MOSFET 40A/80A' },
  { s: '04', name: '10 MVP & B01–B14', note: '100% cắt độc lập + QUATEST 2' },
  { s: '05', name: 'Khóa v1 & QC 100%', note: 'Test Jig 30 phút/bộ + dán QR' },
];

const QC_LOAD = [
  { year: 'Y1 (240)', hrs: 10.0, cap: 25, tier: 'Bậc 1' },
  { year: 'Y2 (420)', hrs: 17.5, cap: 25, tier: 'Bậc 1' },
  { year: 'Y3 (540)', hrs: 22.5, cap: 45, tier: 'Bậc 2' },
  { year: 'Y4 (660)', hrs: 27.5, cap: 45, tier: 'Bậc 2' },
];

const KR_PILLARS = [
  {
    code: 'KR1',
    title: 'Vật chất & Bàn QC',
    stat: '30,00 tr CAPEX',
    desc: 'Mẫu PBL5 1S1P/2S1P, bàn tải giả 60V–60A (14 tr), 10 MVP (11 tr), Test Jig + 2 hộp demo (5 tr), phòng QC 20 m² Hòa Khánh.',
  },
  {
    code: 'KR2',
    title: 'Trí tuệ & SHTT',
    stat: '0 đ bản quyền OSS',
    desc: 'Thiết kế mạch, Firmware ESP32-S3, RF SOH (0,8973 pp), SmartBMS App, Event Log; khóa Git & đăng ký quyền tác giả + nhãn hiệu (1,8 tr).',
  },
  {
    code: 'KR3',
    title: 'Con người RACI',
    stat: '7 SV · Tách QA',
    desc: 'Chia 7 vai HW/FW/AI/QA/SX/KD/TC; nguyên tắc cứng: người ký duyệt QC & an toàn độc lập với người sửa thiết kế.',
  },
  {
    code: 'KR4',
    title: 'Tài chính theo cổng',
    stat: '96,25 tr vốn mồi',
    desc: '13,75 tr/thành viên giải ngân theo cổng; giữ sẵn 04 bộ đổi 1-đổi-1 ngay trong lô đầu 50 bộ (24,25 tr NWC).',
  },
];

export const EngineeringOpsSection: React.FC = () => {
  const [tab, setTab] = useState<'ka' | 'kr'>('ka');

  return (
    <section id="ka-kr" className="pitch-scene bg-[#FAF7F2] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <Eyebrow text="KHỐI 6–7 · KA & KR · NGUYỄN QUANG TRƯỜNG · HOẠT ĐỘNG & NGUỒN LỰC" accent="coral" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight">
              Lộ trình R&amp;D 5 chặng, QC 100% tải giả &amp; 4 trụ cột nguồn lực lõi
            </h2>
          </div>

          {/* 2-Tab Switcher (KA first -> KR second) */}
          <div className="inline-flex rounded-[6px] border-2 border-[#111827] bg-white p-1 gap-1 shadow-[3px_3px_0px_#111827]">
            {[
              { id: 'ka', icon: Wrench, label: 'Khối 6 · KA (R&D & QC)' },
              { id: 'kr', icon: Cpu, label: 'Khối 7 · KR (4 Nguồn lực)' },
            ].map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id as 'ka' | 'kr')}
                  className={`px-3.5 py-2 rounded-[4px] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#111827] text-[#F5B82E]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: KA — 5-Stage Engineering Roadmap + QC Bench Utilization */}
        {tab === 'ka' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {RD_STAGES.map((st) => (
                <div key={st.s} className="tactile-card p-4 bg-white space-y-1.5">
                  <div className="font-mono-tech text-[11px] font-extrabold text-[#0F766E]">
                    CHẶNG {st.s}
                  </div>
                  <div className="font-display font-extrabold text-sm text-[#111827]">{st.name}</div>
                  <p className="text-xs text-slate-600">{st.note}</p>
                </div>
              ))}
            </div>

            <div className="tactile-card p-5 bg-white grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-2.5">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-bold text-[#E85D3F]">
                  <Factory className="w-4 h-4" />
                  <span>CÔNG SUẤT 1 TRẠM QC · 30 PHÚT / BỘ</span>
                </div>
                <h3 className="font-display font-extrabold text-xl text-[#111827]">
                  1 bàn QC đủ gánh 660 bộ/năm nhờ rải lô 105–135 bộ
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Mỗi bộ mạch phải qua đủ <strong>14 bài thử thiết kế (B01–B14)</strong> ở giai đoạn
                  MVP và <strong>QC 100% tải giả 30 phút</strong> theo từng số Serial trước khi dán
                  tem QR kích hoạt.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-3">
                {QC_LOAD.map((row) => {
                  const pct = Math.round((row.hrs / row.cap) * 100);
                  return (
                    <div key={row.year} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-[#111827]">
                          {row.year}{' '}
                          <span className="font-mono-tech text-[10px] text-slate-500">
                            ({row.tier} · Trần {row.cap}h/th)
                          </span>
                        </span>
                        <span className="font-mono-tech text-[#0F766E]">
                          {row.hrs.toFixed(1).replace('.', ',')} giờ/tháng ({pct}%)
                        </span>
                      </div>
                      <div className="h-3 bg-slate-200 rounded-full overflow-hidden border border-[#111827]/20">
                        <div
                          className="h-full rounded-full bg-[#0D9488]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: KR — 4 Key Resource Pillars */}
        {tab === 'kr' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {KR_PILLARS.map((k) => (
              <div key={k.code} className="tactile-card p-5 bg-white flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-extrabold bg-[#111827] text-[#2DD4BF] px-2 py-0.5 rounded">
                      {k.code}
                    </span>
                    <EvidenceBadge code="EST" />
                  </div>
                  <div className="font-display font-extrabold text-lg text-[#111827]">{k.title}</div>
                  <div className="font-mono-tech text-xs font-extrabold text-[#E85D3F]">
                    {k.stat}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{k.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
