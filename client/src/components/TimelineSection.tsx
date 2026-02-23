/* ============================================================
   TimelineSection — 山水人文設計系統
   垂直時間軸，印章節點，歷史照片卡片，交替左右排列
   ============================================================ */

import { useEffect, useRef, useState } from "react";

const TIMELINE_IMAGE =
  "https://private-us-east-1.manuscdn.com/sessionFile/9PQAy5NytAO3Q24gIMpw0k/sandbox/XIzdnC0EvU9UrUDFHvoVuA-img-2_1771835375000_na1fn_dGltZWxpbmUtMTk3MHM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOVBRQXk1Tnl0QU8zUTI0Z0lNcHcway9zYW5kYm94L1hJemRuQzBFdlU5VXJVREZIdm9WdUEtaW1nLTJfMTc3MTgzNTM3NTAwMF9uYTFmbl9kR2x0Wld4cGJtVXRNVGszTUhNLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=QpMCPvMCUH0V8xxC4vAEx3oYTzvJb5q86H1UjA~la7VNNgApBU3sX6V0R6DAerYQP7AXntUQN29gTSW9yQRW7TpwpAsY6eTgCkeXjLYStaJ-SxlsN8NB6nclNGsAhYyDZBVegk-LDNK7U7WXxhKDC4H4p8oJ4vFqljyMYJ~KhywE7e4o6YyMo8YmPhAxMDphiA0Htwjjb59YBM1c~Q5ZkvxUtPlfhvmEzaRCEjF-5YGgiJ2S-KFUz8zDXrXWYAOXsjeW21NH2Vre9Kdo949166Xi-olAa8BKhXE47EmRZTPXxmO9x475ftU90q4DwRHpGFfzhcyY5Fkj81E3rCQJOg__";

const MODERN_IMAGE =
  "https://private-us-east-1.manuscdn.com/sessionFile/9PQAy5NytAO3Q24gIMpw0k/sandbox/XIzdnC0EvU9UrUDFHvoVuA-img-4_1771835372000_na1fn_bW9kZXJuLXRzdWVuLXdhbg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOVBRQXk1Tnl0QU8zUTI0Z0lNcHcway9zYW5kYm94L1hJemRuQzBFdlU5VXJVREZIdm9WdUEtaW1nLTRfMTc3MTgzNTM3MjAwMF9uYTFmbl9iVzlrWlhKdUxYUnpkV1Z1TFhkaGJnLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=imhbcbBMKoZFIFUgibojPJl~86G9RZKSyYcHq0JhhmqS0YLGTqVYjYcknZqp2iur4~0-y7PXHUHikZm1I6b0Gb~~FQiwbzUlIOFHda-NAvUuZkkPD~hNfuwAEqbkbaPbBVS5c9fgzNQhc9e62Xv7Cx9qfXL8eSu7mWgUDWxpc9UosjkotZt~~QV9HfePaKMqEcZSQhhltZKtrluIHQhEfAV~ui9VFUeqJnKyWVSiZvVMw6NlXYUkal3J6cHGr04IUmpETcaavnVlxFn7jSUcMO6rR6MEiagrb75vMH60awRp3i9Em5Sy7ZXrkSLZ1Ulk~lirKkbppE-WERoXR-L9EQ__";

const events = [
  {
    year: "古代",
    era: "漁村時代",
    title: "淺灣聚落",
    desc: "荃灣古稱「淺灣」，因水淺船隻易擱淺而得名。客家族群在此聚居，以漁業和農耕為生，形成多個鄉村聚落。",
    image: null,
    side: "left",
    color: "oklch(0.55 0.06 200)",
  },
  {
    year: "1950s",
    era: "工業萌芽",
    title: "紡織業興起",
    desc: "上海工業家帶來紡織廠技術，荃灣成為香港重要的紡織業中心。大批工人移居此地，形成新的社區面貌。",
    image: TIMELINE_IMAGE,
    side: "right",
    color: "oklch(0.60 0.10 50)",
  },
  {
    year: "1961",
    era: "衛星城市",
    title: "政府宣佈建設",
    desc: "香港政府刊憲宣佈將荃灣發展成新一代衛星城市，移山填海大興土木，荃灣正式踏上現代化之路。",
    image: null,
    side: "left",
    color: "oklch(0.70 0.14 60)",
  },
  {
    year: "1970s",
    era: "快速發展",
    title: "城市面貌成形",
    desc: "荃灣新市鎮快速發展，公共屋邨、商業中心相繼落成。1974 年荃灣地鐵通車，令荃灣與市區緊密相連。",
    image: null,
    side: "right",
    color: "oklch(0.48 0.09 155)",
  },
  {
    year: "2000s",
    era: "轉型蛻變",
    title: "後工業時代",
    desc: "工廠遷出，舊廠房轉型為創意文化空間。南豐紗廠（The Mills）等項目成為荃灣文化復興的象徵。",
    image: null,
    side: "left",
    color: "oklch(0.35 0.07 240)",
  },
  {
    year: "2026",
    era: "人文科技",
    title: "荃優悠 2.0",
    desc: "六十五週年之際，荃優悠 2.0 以 AI 科技重現荃灣歷史，讓每一位訪客親臨每一個重要時刻，與荃灣街坊共同見證這座城市的傳奇。",
    image: MODERN_IMAGE,
    side: "right",
    color: "oklch(0.25 0.07 240)",
  },
];

function TimelineItem({
  event,
  index,
}: {
  event: (typeof events)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isLeft = event.side === "left";

  return (
    <div
      ref={ref}
      className={`relative flex items-start gap-0 lg:gap-8 mb-16 ${
        isLeft ? "flex-row" : "flex-row-reverse"
      } transition-all duration-1000 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      {/* 內容卡片 */}
      <div className={`flex-1 ${isLeft ? "pr-8 lg:pr-12 text-right" : "pl-8 lg:pl-12 text-left"}`}>
        <div className="inline-block">
          {/* 年份標籤 */}
          <div
            className={`flex items-center gap-2 mb-2 ${isLeft ? "justify-end" : "justify-start"}`}
          >
            <span
              className="text-3xl font-black"
              style={{ fontFamily: "var(--font-number)", color: event.color }}
            >
              {event.year}
            </span>
            <span
              className="text-xs font-semibold tracking-widest px-2 py-0.5 rounded-sm"
              style={{
                backgroundColor: `${event.color.replace(")", "/0.12)")}`,
                color: event.color,
                fontFamily: "var(--font-sans)",
              }}
            >
              {event.era}
            </span>
          </div>

          {/* 標題 */}
          <h3
            className="text-2xl font-bold text-[oklch(0.18_0.05_240)] mb-3"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {event.title}
          </h3>

          {/* 描述 */}
          <p
            className="text-[oklch(0.45_0.04_240)] text-sm leading-relaxed max-w-sm"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {event.desc}
          </p>

          {/* 圖片 */}
          {event.image && (
            <div className={`mt-4 ${isLeft ? "ml-auto" : "mr-auto"} w-full max-w-xs`}>
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-40 object-cover rounded-sm shadow-md"
              />
            </div>
          )}
        </div>
      </div>

      {/* 中軸節點 */}
      <div className="relative flex-shrink-0 flex flex-col items-center">
        {/* 節點圓圈 */}
        <div
          className="relative w-14 h-14 rounded-full border-2 flex items-center justify-center bg-white shadow-md z-10"
          style={{ borderColor: event.color }}
        >
          <span
            className="text-xs font-bold text-center leading-tight"
            style={{ color: event.color, fontFamily: "var(--font-serif)" }}
          >
            {event.year.length <= 4 ? event.year : event.era.slice(0, 2)}
          </span>
          {/* 漣漪效果 */}
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{ backgroundColor: event.color }}
          />
        </div>
      </div>

      {/* 右側空白（平衡佈局） */}
      <div className="flex-1" />
    </div>
  );
}

export default function TimelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setHeaderVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative py-24 bg-[oklch(0.15_0.05_240)]"
    >
      {/* 裝飾背景 */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 60px,
              oklch(0.97 0.01 90 / 0.3) 60px,
              oklch(0.97 0.01 90 / 0.3) 61px
            )`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 標題 */}
        <div
          className={`mb-20 text-center transition-all duration-1000 ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-px bg-[oklch(0.70_0.14_60)]" />
            <span
              className="text-[oklch(0.70_0.14_60)] text-sm font-semibold tracking-[0.25em]"
              style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
            >
              Timeline · 歷史時間軸
            </span>
            <div className="w-16 h-px bg-[oklch(0.70_0.14_60)]" />
          </div>
          <h2
            className="text-4xl sm:text-5xl font-black text-white leading-tight"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            荃灣的
            <span className="text-[oklch(0.70_0.14_60)]">歷史長河</span>
          </h2>
          <p
            className="mt-4 text-white/60 text-base max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            從漁村到衛星城市，從工業重鎮到人文科技平台，荃灣的故事橫跨數個世紀。
          </p>
        </div>

        {/* 時間軸 */}
        <div className="relative">
          {/* 中軸線 */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[oklch(0.70_0.14_60)] via-white/20 to-[oklch(0.25_0.07_240)] -translate-x-1/2" />

          {events.map((event, i) => (
            <TimelineItem key={event.year} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
