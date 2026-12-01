import React from 'react';
import { PresentationProvider } from './context/PresentationContext';
import { TopProgressBar } from './components/chrome/TopProgressBar';
import { Navbar } from './components/chrome/Navbar';
import { ChaptersRail } from './components/chrome/ChaptersRail';
import { PresenterHUD } from './components/chrome/PresenterHUD';
import { SectionSeam } from './components/ui/Primitives';
import { HeroSection } from './components/sections/HeroSection';
import { PainSpineSection } from './components/sections/PainSpineSection';
import { CustomerSegmentsSection } from './components/sections/CustomerSegmentsSection';
import { HardwareVPSection } from './components/sections/HardwareVPSection';
import { DiagnosticLoopSection } from './components/sections/DiagnosticLoopSection';
import { ChannelsSection } from './components/sections/ChannelsSection';
import { CustomerRelationshipsSection } from './components/sections/CustomerRelationshipsSection';
import { RevenueSection } from './components/sections/RevenueSection';
import { EngineeringOpsSection } from './components/sections/EngineeringOpsSection';
import { PartnershipsSection } from './components/sections/PartnershipsSection';
import { FinancePaybackSection } from './components/sections/FinancePaybackSection';
import { ValidationSafetySection } from './components/sections/ValidationSafetySection';
import { BmcOverviewSection } from './components/sections/BmcOverviewSection';
import { ClosingSection } from './components/sections/ClosingSection';
import { EvidenceVaultDrawer } from './components/overlays/EvidenceVaultDrawer';
import { BmcModal } from './components/overlays/BmcModal';
import { QrSplashModal } from './components/overlays/QrSplashModal';

export const App: React.FC = () => {
  return (
    <PresentationProvider>
      <TopProgressBar />
      <Navbar />
      <ChaptersRail />

      <main className="2xl:pl-14">
        {/* 01. Opening Hero & Live QR */}
        <HeroSection />
        <SectionSeam from="#FAF7F2" to="#111827" />

        {/* 02. Narrative Spine: EV Wave & Workshop Pains */}
        <PainSpineSection />
        <SectionSeam from="#111827" to="#FAF7F2" />

        {/* 03. Khối 1 (CS) — Trịnh Quang Khải */}
        <CustomerSegmentsSection />

        {/* 04. Khối 2 (VP) — Lê Thanh Lâm */}
        <HardwareVPSection />
        <SectionSeam from="#FAF7F2" to="#E8F3EC" />

        {/* 05. Demo & ROI — Lê Thanh Lâm */}
        <DiagnosticLoopSection />
        <SectionSeam from="#E8F3EC" to="#FBFBF7" />

        {/* 06. Khối 3 (CH) — Nguyễn Trường Thịnh (Slide 1) */}
        <ChannelsSection />
        <SectionSeam from="#FBFBF7" to="#F4F2EA" />

        {/* 07. Khối 4 (CR) — Nguyễn Trường Thịnh (Slide 2) */}
        <CustomerRelationshipsSection />
        <SectionSeam from="#F4F2EA" to="#111827" />

        {/* 08. Khối 5 (R$) — Phạm Trà Đình Bảo */}
        <RevenueSection />
        <SectionSeam from="#111827" to="#FAF7F2" />

        {/* 09. Khối 6–7 (KA & KR) — Nguyễn Quang Trường */}
        <EngineeringOpsSection />
        <SectionSeam from="#FAF7F2" to="#E8F3EC" />

        {/* 10. Khối 8 (KP) — Nguyễn Hữu Nghĩa */}
        <PartnershipsSection />
        <SectionSeam from="#E8F3EC" to="#111827" />

        {/* 11. Khối 9 (C$) — Đoàn Anh Khoa */}
        <FinancePaybackSection />
        <SectionSeam from="#111827" to="#E8F3EC" />

        {/* 12. Kiểm chứng An toàn, Stage-Gate & Pivot PA2 */}
        <ValidationSafetySection />
        <SectionSeam from="#E8F3EC" to="#FAF7F2" />

        {/* 13. Tổng thể 9 khối Business Model Canvas */}
        <BmcOverviewSection />
        <SectionSeam from="#FAF7F2" to="#111827" />

        {/* 14. Kết màn, Đội ngũ 7 thành viên & Kho Phản biện */}
        <ClosingSection />
      </main>

      {/* Dual-Mode Projector HUD + Instant Overlays */}
      <PresenterHUD />
      <EvidenceVaultDrawer />
      <BmcModal />
      <QrSplashModal />
    </PresentationProvider>
  );
};

export default App;
