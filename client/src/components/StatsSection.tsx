/* ============================================================
   StatsSection — 山水人文設計系統
   荃灣數據統計展示，動態計數動畫，斜切背景
   ============================================================ */

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 65, suffix: "年", label: "衛星城市歷史", desc: "1961年正式建立" },
  { value: 80, suffix: "萬+", label: "區內居民", desc: "香港最大新市鎮之一" },
  { value: 77, suffix: "km²", label: "總面積", desc: "包括荃灣、葵涌、青衣" },
  { value: 1982, suffix: "", label: "地鐵通車年份", desc: "荃灣綫正式開通" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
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
    <section
      ref={sectionRef}
      className="relative py-20 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, oklch(0.25 0.07 240) 0%, oklch(0.35 0.08 220) 50%, oklch(0.48 0.09 155) 100%)",
      }}
    >
      {/* 斜切裝飾 */}
      <div
        className="absolute top-0 left-0 right-0 h-16 bg-[oklch(0.97_0.01_90)]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 100%)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-16 bg-[oklch(0.15_0.05_240)]"
        style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%, 0 100%)" }}
      />

      {/* 裝飾圓形 */}
      <div className="absolute top-1/2 left-0 w-64 h-64 rounded-full bg-white/5 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-48 h-48 rounded-full bg-white/5 translate-x-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-1000 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div
                className="text-4xl sm:text-5xl font-black text-[oklch(0.70_0.14_60)] mb-2"
                style={{ fontFamily: "var(--font-number)" }}
              >
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <div
                className="text-white font-bold text-base mb-1"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {stat.label}
              </div>
              <div
                className="text-white/50 text-xs"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
