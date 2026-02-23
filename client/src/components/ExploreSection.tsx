/* ============================================================
   ExploreSection — 山水人文設計系統
   時空穿梭互動體驗，左右對比滑桿，70年代 vs 現代
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";

const TIMELINE_IMAGE =
  "https://private-us-east-1.manuscdn.com/sessionFile/9PQAy5NytAO3Q24gIMpw0k/sandbox/XIzdnC0EvU9UrUDFHvoVuA-img-2_1771835375000_na1fn_dGltZWxpbmUtMTk3MHM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOVBRQXk1Tnl0QU8zUTI0Z0lNcHcway9zYW5kYm94L1hJemRuQzBFdlU5VXJVREZIdm9WdUEtaW1nLTJfMTc3MTgzNTM3NTAwMF9uYTFmbl9kR2x0Wld4cGJtVXRNVGszTUhNLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=QpMCPvMCUH0V8xxC4vAEx3oYTzvJb5q86H1UjA~la7VNNgApBU3sX6V0R6DAerYQP7AXntUQN29gTSW9yQRW7TpwpAsY6eTgCkeXjLYStaJ-SxlsN8NB6nclNGsAhYyDZBVegk-LDNK7U7WXxhKDC4H4p8oJ4vFqljyMYJ~KhywE7e4o6YyMo8YmPhAxMDphiA0Htwjjb59YBM1c~Q5ZkvxUtPlfhvmEzaRCEjF-5YGgiJ2S-KFUz8zDXrXWYAOXsjeW21NH2Vre9Kdo949166Xi-olAa8BKhXE47EmRZTPXxmO9x475ftU90q4DwRHpGFfzhcyY5Fkj81E3rCQJOg__";

const MODERN_IMAGE =
  "https://private-us-east-1.manuscdn.com/sessionFile/9PQAy5NytAO3Q24gIMpw0k/sandbox/XIzdnC0EvU9UrUDFHvoVuA-img-4_1771835372000_na1fn_bW9kZXJuLXRzdWVuLXdhbg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOVBRQXk1Tnl0QU8zUTI0Z0lNcHcway9zYW5kYm94L1hJemRuQzBFdlU5VXJVREZIdm9WdUEtaW1nLTRfMTc3MTgzNTM3MjAwMF9uYTFmbl9iVzlrWlhKdUxYUnpkV1Z1TFhkaGJnLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=imhbcbBMKoZFIFUgibojPJl~86G9RZKSyYcHq0JhhmqS0YLGTqVYjYcknZqp2iur4~0-y7PXHUHikZm1I6b0Gb~~FQiwbzUlIOFHda-NAvUuZkkPD~hNfuwAEqbkbaPbBVS5c9fgzNQhc9e62Xv7Cx9qfXL8eSu7mWgUDWxpc9UosjkotZt~~QV9HfePaKMqEcZSQhhltZKtrluIHQhEfAV~ui9VFUeqJnKyWVSiZvVMw6NlXYUkal3J6cHGr04IUmpETcaavnVlxFn7jSUcMO6rR6MEiagrb75vMH60awRp3i9Em5Sy7ZXrkSLZ1Ulk~lirKkbppE-WERoXR-L9EQ__";

const experiences = [
  {
    id: 1,
    era: "1970年代",
    title: "工業荃灣",
    subtitle: "紡織廠的黃金歲月",
    desc: "走進 70 年代的荃灣，感受紡織廠機器的轟鳴聲，與工人街坊一起體驗那個充滿活力的工業時代。",
    image: TIMELINE_IMAGE,
    color: "oklch(0.60 0.10 50)",
    tags: ["紡織業", "移民社區", "工廠生活"],
  },
  {
    id: 2,
    era: "21世紀",
    title: "現代荃灣",
    subtitle: "人文科技的新篇章",
    desc: "探索今日的荃灣，從活化工廠到海濱公園，從傳統廟宇到現代商場，感受這座城市的多元魅力。",
    image: MODERN_IMAGE,
    color: "oklch(0.25 0.07 240)",
    tags: ["文化藝術", "海濱休閒", "美食探索"],
  },
];

export default function ExploreSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // 滑桿拖曳邏輯
  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging || !sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", () => setIsDragging(false));
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", () => setIsDragging(false));
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", () => setIsDragging(false));
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", () => setIsDragging(false));
    };
  }, [isDragging]);

  return (
    <section id="explore" ref={sectionRef} className="relative py-24 bg-[oklch(0.94_0.02_80)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 標題 */}
        <div
          className={`mb-16 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-[oklch(0.70_0.14_60)]" />
            <span
              className="text-[oklch(0.70_0.14_60)] text-sm font-semibold tracking-[0.25em]"
              style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
            >
              Explore · 時空探索
            </span>
          </div>
          <h2
            className="text-4xl sm:text-5xl font-black text-[oklch(0.18_0.05_240)] leading-tight"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            穿越時空
            <span className="text-[oklch(0.70_0.14_60)]">，探索荃灣</span>
          </h2>
          <p
            className="mt-4 text-[oklch(0.45_0.04_240)] text-base max-w-2xl"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            拖動中間的滑桿，親眼見證荃灣從 70 年代工業城市到現代都市的蛻變歷程。
          </p>
        </div>

        {/* 時空對比滑桿 */}
        <div
          ref={sliderRef}
          className={`relative h-80 sm:h-96 lg:h-[500px] rounded-lg overflow-hidden cursor-ew-resize shadow-2xl transition-all duration-1000 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
          style={{ transitionDelay: "0.2s" }}
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
        >
          {/* 現代圖片（底層） */}
          <div className="absolute inset-0">
            <img src={MODERN_IMAGE} alt="現代荃灣" className="w-full h-full object-cover" />
            <div className="absolute bottom-4 right-4 bg-[oklch(0.25_0.07_240/0.85)] text-white px-3 py-1.5 rounded-sm">
              <span className="text-sm font-bold" style={{ fontFamily: "var(--font-serif)" }}>
                21世紀 · 現代荃灣
              </span>
            </div>
          </div>

          {/* 70年代圖片（上層，裁切） */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img src={TIMELINE_IMAGE} alt="70年代荃灣" className="w-full h-full object-cover" />
            <div className="absolute bottom-4 left-4 bg-[oklch(0.60_0.10_50/0.85)] text-white px-3 py-1.5 rounded-sm">
              <span className="text-sm font-bold" style={{ fontFamily: "var(--font-serif)" }}>
                1970年代 · 工業荃灣
              </span>
            </div>
          </div>

          {/* 滑桿線 */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
            style={{ left: `${sliderPos}%` }}
          >
            {/* 滑桿手柄 */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center gap-0.5">
              <ArrowLeft size={12} className="text-[oklch(0.25_0.07_240)]" />
              <ArrowRight size={12} className="text-[oklch(0.25_0.07_240)]" />
            </div>
          </div>

          {/* 提示文字 */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full pointer-events-none">
            拖動滑桿穿越時空
          </div>
        </div>

        {/* 體驗卡片 */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              className={`float-card bg-white rounded-lg overflow-hidden shadow-md border border-[oklch(0.88_0.02_240)] transition-all duration-1000 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${0.4 + i * 0.15}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span
                    className="text-xs font-bold px-2 py-1 rounded-sm text-white"
                    style={{ backgroundColor: exp.color }}
                  >
                    {exp.era}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3
                  className="text-xl font-black text-[oklch(0.18_0.05_240)] mb-1"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {exp.title}
                </h3>
                <p
                  className="text-sm font-medium mb-3"
                  style={{ color: exp.color, fontFamily: "var(--font-display)", fontStyle: "italic" }}
                >
                  {exp.subtitle}
                </p>
                <p
                  className="text-[oklch(0.45_0.04_240)] text-sm leading-relaxed mb-4"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {exp.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded-sm"
                      style={{
                        backgroundColor: `${exp.color.replace(")", "/0.1)")}`,
                        color: exp.color,
                        fontFamily: "var(--font-sans)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  className="flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
                  style={{ color: exp.color, fontFamily: "var(--font-serif)" }}
                  onClick={() => {
                    const el = document.querySelector("#ai-map");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <Play size={14} />
                  開始探索
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
