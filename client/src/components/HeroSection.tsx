/* ============================================================
   HeroSection — 山水人文設計系統
   全屏英雄區塊，水墨融合新舊荃灣，視差效果
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const HERO_IMAGE =
  "https://private-us-east-1.manuscdn.com/sessionFile/9PQAy5NytAO3Q24gIMpw0k/sandbox/XIzdnC0EvU9UrUDFHvoVuA-img-1_1771835369000_na1fn_aGVyby10c3Vlbi13YW4.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOVBRQXk1Tnl0QU8zUTI0Z0lNcHcway9zYW5kYm94L1hJemRuQzBFdlU5VXJVREZIdm9WdUEtaW1nLTFfMTc3MTgzNTM2OTAwMF9uYTFmbl9hR1Z5YnkxMGMzVmxiaTEzWVc0LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=PezLZghj9FZCcg4qtEcvsviehEmUvjS3X2p49yAsgOw0p-pE01YetZr~QdVm7bDodJJrZ5vrc7hCpY6IrHJsQDNeG-yxrDftRCJygPo5sgts2ed-r0lpdkHRd4b20npR8DpXEMY69PjoPDb9uWVwDVI0h9psY2adwNFBUVYDjNum0Kuu1hGz96Gdzy0yCae0Lfljj29U4SFLqiUvndnMIqulJ-ALdG6Lt79uLoA2~Rbo7kPfs5Qdcr0CCezVdf8yiLLPPBQS9Y1-c1vUaLd-Bu4jJmxIR5~jGGpRPQKB~xNYEjVmE19PAU-rxRC-DCGEJZVJ6JPy2A9of~GNvHZHLQ__";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [offsetY, setOffsetY] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        setOffsetY(window.scrollY * 0.4);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToNext = () => {
    const el = document.querySelector("#about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen min-h-[600px] overflow-hidden"
    >
      {/* 背景圖片視差 */}
      <div
        className="absolute inset-0 w-full h-[120%]"
        style={{ transform: `translateY(${offsetY}px)` }}
      >
        <img
          src={HERO_IMAGE}
          alt="荃灣時空全景"
          className="w-full h-full object-cover object-center"
        />
        {/* 漸層遮罩 */}
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.15_0.05_240/0.3)] via-[oklch(0.15_0.05_240/0.4)] to-[oklch(0.15_0.05_240/0.85)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.15_0.05_240/0.5)] via-transparent to-transparent" />
      </div>

      {/* 裝飾：水墨筆觸 SVG */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-20 pointer-events-none">
        <svg viewBox="0 0 400 800" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <path
            d="M380 0 Q350 200 320 400 Q290 600 260 800"
            stroke="oklch(0.70 0.14 60)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="8 4"
            opacity="0.6"
          />
          <path
            d="M400 100 Q370 300 340 500 Q310 700 280 800"
            stroke="white"
            strokeWidth="1"
            fill="none"
            opacity="0.3"
          />
        </svg>
      </div>

      {/* 主要內容 */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto">
        {/* 週年標記 */}
        <div
          className={`mb-6 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "0.1s" }}
        >
          <div className="inline-flex items-center gap-3">
            <div className="w-8 h-px bg-[oklch(0.70_0.14_60)]" />
            <span
              className="text-[oklch(0.70_0.14_60)] text-sm font-semibold tracking-[0.3em] uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Tsuen Wan · 65th Anniversary
            </span>
            <div className="w-8 h-px bg-[oklch(0.70_0.14_60)]" />
          </div>
        </div>

        {/* 主標題 */}
        <div
          className={`transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "0.3s" }}
        >
          <h1
            className="text-white leading-tight mb-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <span className="block text-5xl sm:text-6xl lg:text-8xl font-black">
              荃優悠
            </span>
            <span
              className="block text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.85_0.08_60)] mt-2"
              style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
            >
              2.0
            </span>
          </h1>
        </div>

        {/* 副標題 */}
        <div
          className={`transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "0.5s" }}
        >
          <p
            className="text-white/90 text-xl sm:text-2xl font-medium mb-3 max-w-xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            時空穿梭荃灣
          </p>
          <p
            className="text-white/70 text-base sm:text-lg max-w-2xl leading-relaxed"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            走進時間囊，探索 70 年代與 21 世紀的荃灣。
            <br className="hidden sm:block" />
            結合 AI 地圖與公開數據，帶你親歷每一個重要時刻。
          </p>
        </div>

        {/* CTA 按鈕 */}
        <div
          className={`mt-10 flex flex-wrap gap-4 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "0.7s" }}
        >
          <button
            onClick={() => document.querySelector("#explore")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 bg-[oklch(0.70_0.14_60)] text-white font-bold text-base rounded-sm hover:bg-[oklch(0.65_0.14_60)] transition-all duration-300 hover:shadow-lg hover:shadow-[oklch(0.70_0.14_60/0.4)] hover:-translate-y-0.5"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            開始時空探索
          </button>
          <button
            onClick={() => document.querySelector("#timeline")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 border border-white/50 text-white font-medium text-base rounded-sm hover:border-white hover:bg-white/10 transition-all duration-300"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            探索歷史時間軸
          </button>
        </div>

        {/* 數據統計 */}
        <div
          className={`mt-14 flex gap-10 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "0.9s" }}
        >
          {[
            { num: "65", unit: "週年", label: "衛星城市" },
            { num: "80+", unit: "萬", label: "區內居民" },
            { num: "1961", unit: "年", label: "正式建立" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="flex items-baseline gap-1">
                <span
                  className="text-[oklch(0.70_0.14_60)] text-3xl font-black"
                  style={{ fontFamily: "var(--font-number)" }}
                >
                  {stat.num}
                </span>
                <span className="text-white/70 text-sm">{stat.unit}</span>
              </div>
              <div className="text-white/50 text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 向下滾動提示 */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
      >
        <span className="text-xs tracking-widest" style={{ fontFamily: "var(--font-sans)" }}>
          向下探索
        </span>
        <ChevronDown size={20} className="animate-bounce" />
      </button>
    </section>
  );
}
