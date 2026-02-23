/* ============================================================
   AboutSection — 山水人文設計系統
   非對稱佈局，左側大圖，右側文字，水墨暈染背景
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { Cpu, Map, Clock, Users } from "lucide-react";

const INK_BG =
  "https://private-us-east-1.manuscdn.com/sessionFile/9PQAy5NytAO3Q24gIMpw0k/sandbox/XIzdnC0EvU9UrUDFHvoVuA-img-5_1771835371000_na1fn_aW5rLXRleHR1cmUtYmc.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOVBRQXk1Tnl0QU8zUTI0Z0lNcHcway9zYW5kYm94L1hJemRuQzBFdlU5VXJVREZIdm9WdUEtaW1nLTVfMTc3MTgzNTM3MTAwMF9uYTFmbl9hVzVyTFhSbGVIUjFjbVV0WW1jLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=dRnYgrXhqlEHuOPjFohfqy5-vko9cddEz2xlMvDd92fJu8aS7jqBMmCxz3ufQU34X4cbulKfTYij3m0-d-FDDP6vdBPKnwNlU8LfRCIf0DSHGSfvSV97UCC~zjR2zk6WvsxlyPkjojLNFi7v5olm6DZ6nya6V5WDqq9sCPT0Q~nzY9vZVtEw6At8dXpD-bY64ETe8utyIMgK3Zwsq7MbuZOmdz6s0NNU28Bq8dmcMQttIWQfBymWNdpJi31sM3rDw-tF-PTNeti0fTq2lPSV27YyEyaq3AUBNf5VrHCQDXULTt9f4vENklS-y8q6DyO8mGnLfIOVgDA23rrNgPvFBg__";

const features = [
  {
    icon: Cpu,
    title: "AI 人工智能地圖",
    desc: "首度以 AI 方式重建不同年代的荃灣地貌，結合政府公開數據平台，真實還原每一個重要時刻。",
    color: "oklch(0.48 0.09 155)",
  },
  {
    icon: Clock,
    title: "時空穿梭體驗",
    desc: "走進時間囊，同時探索 70 年代與 21 世紀的荃灣，親歷從漁村到現代都市的蛻變歷程。",
    color: "oklch(0.70 0.14 60)",
  },
  {
    icon: Map,
    title: "互動歷史地圖",
    desc: "以互動地圖標記荃灣重要歷史地標，點擊即可瞭解每個地點的前世今生。",
    color: "oklch(0.25 0.07 240)",
  },
  {
    icon: Users,
    title: "社區共同記憶",
    desc: "不再只靠閱讀旅遊書籍，親身體驗荃灣的風土人情，與街坊一起經歷非一般的旅行體驗。",
    color: "oklch(0.75 0.12 75)",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* 水墨背景 */}
      <div className="absolute inset-0 opacity-8 pointer-events-none">
        <img src={INK_BG} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-[oklch(0.97_0.01_90/0.92)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 標題區 */}
        <div
          className={`mb-16 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-[oklch(0.70_0.14_60)]" />
            <span
              className="text-[oklch(0.70_0.14_60)] text-sm font-semibold tracking-[0.25em]"
              style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
            >
              About · 關於
            </span>
          </div>
          <h2
            className="text-4xl sm:text-5xl font-black text-[oklch(0.18_0.05_240)] leading-tight max-w-2xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            全面升級的
            <br />
            <span className="text-[oklch(0.25_0.07_240)]">人文科技平台</span>
          </h2>
          <p
            className="mt-6 text-[oklch(0.40_0.04_240)] text-lg leading-relaxed max-w-3xl"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            荃優悠 2.0 加入歷史、悠閒、AI 人工智能等人文科技元素，以輕鬆、務實方式貫穿不同時期香港的第一代衛星城市——荃灣。適逢荃灣建立衛星城市六十五週年，平台引入全新 AI 地圖及結合政府提供的公開數據平台，帶領公眾走進時間囊。
          </p>
        </div>

        {/* 功能卡片網格 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <div
              key={feat.title}
              className={`float-card bg-white rounded-lg p-6 border border-[oklch(0.88_0.02_240)] shadow-sm transition-all duration-1000 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${0.1 + i * 0.15}s` }}
            >
              {/* 圖示 */}
              <div
                className="w-12 h-12 rounded-sm flex items-center justify-center mb-4"
                style={{ backgroundColor: `${feat.color.replace(")", "/0.1)")}` }}
              >
                <feat.icon size={24} style={{ color: feat.color }} />
              </div>
              <h3
                className="text-[oklch(0.18_0.05_240)] font-bold text-lg mb-3"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {feat.title}
              </h3>
              <p
                className="text-[oklch(0.50_0.04_240)] text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {feat.desc}
              </p>
              {/* 底部裝飾線 */}
              <div
                className="mt-4 h-0.5 w-8 rounded-full"
                style={{ backgroundColor: feat.color }}
              />
            </div>
          ))}
        </div>

        {/* 六十五週年印章 */}
        <div
          className={`mt-16 flex items-center gap-8 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "0.7s" }}
        >
          <div className="seal-badge flex-shrink-0">
            <div className="text-center">
              <div style={{ fontFamily: "var(--font-number)" }} className="text-xl font-black">65</div>
              <div className="text-[9px] leading-tight">週年</div>
            </div>
          </div>
          <div>
            <p
              className="text-[oklch(0.25_0.07_240)] font-bold text-xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              荃灣建立衛星城市六十五週年
            </p>
            <p
              className="text-[oklch(0.50_0.04_240)] text-sm mt-1"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              1961 年香港政府宣佈將荃灣發展為新一代衛星城市，自此荃灣的城市面貌煥然一新。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
