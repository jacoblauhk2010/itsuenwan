/* ============================================================
   Home — 荃優悠 2.0 主頁面
   山水人文設計系統：墨藍 + 茶綠 + 琥珀橙 + 雲白
   整合：英雄區塊、關於、時間軸、AI地圖、時空探索、頁腳
   ============================================================ */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TimelineSection from "@/components/TimelineSection";
import AIMapSection from "@/components/AIMapSection";
import ExploreSection from "@/components/ExploreSection";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "oklch(0.97 0.01 90)" }}>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <TimelineSection />
      <StatsSection />
      <AIMapSection />
      <ExploreSection />
      <Footer />
    </div>
  );
}
