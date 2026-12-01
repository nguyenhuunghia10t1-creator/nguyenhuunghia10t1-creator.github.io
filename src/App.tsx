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
import { GoToMarketSection } from './components/sections/GoToMarketSection';
import { RevenueSection } from './components/sections/RevenueSection';
import { EngineeringOpsSection } from './components/sections/EngineeringOpsSection';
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

      <main>
        {/* 01. Opening Hero & Live QR */}
        <HeroSection />
        <SectionSeam from="#FAF7F2" to="#111827" />

        {/* 02. Narrative Spine: EV Wave & Workshop Pains */}
        <PainSpineSection />
        <SectionSeam from="#111827" to="#FAF7F2" />

        {/* 03. Chapter 1: CS — Customer Segments & 2-Way Verified Funnel */}
        <CustomerSegmentsSection />

        {/* 04. Chapter 2: VP — SmartBMS Core 48V-40A, PBL5 Hotspots & Honest Benchmark */}
        <HardwareVPSection />
        <SectionSeam from="#FAF7F2" to="#E8F3EC" />

        {/* 05. Chapter 3: Workbench Loop, Workshop V_net Calculator & EvaluationGuard */}
        <DiagnosticLoopSection />
        <SectionSeam from="#E8F3EC" to="#FAF7F2" />

        {/* 06. Chapter 4: CH & CR — 100% Direct B2B & 3-Tier Local Warranty */}
        <GoToMarketSection />
        <SectionSeam from="#FAF7F2" to="#111827" />

        {/* 07. Chapter 5: R$ — Pricing 850k & 4-Year Revenue Ramp */}
        <RevenueSection />
        <SectionSeam from="#111827" to="#FAF7F2" />

        {/* 08. Chapter 6: KR, KA & KP — Fabless-Lite Ops, QC Capacity & 6 Partner Groups */}
        <EngineeringOpsSection />
        <SectionSeam from="#FAF7F2" to="#111827" />

        {/* 09. Chapter 7: C$ — BOM 430k, Seed Capital 96.25M & Interactive Break-Even Stress Test */}
        <FinancePaybackSection />
        <SectionSeam from="#111827" to="#E8F3EC" />

        {/* 10. Chapter 8: Evidence Honesty, 4 Stage-Gates & Quantified Pivot PA2 */}
        <ValidationSafetySection />
        <SectionSeam from="#E8F3EC" to="#FAF7F2" />

        {/* 11. Chapter 9: Full Interactive 9-Block Business Model Canvas */}
        <BmcOverviewSection />
        <SectionSeam from="#FAF7F2" to="#111827" />

        {/* 12. Closing Credits, 7-Member Roster & Instant Q&A Vault */}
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
