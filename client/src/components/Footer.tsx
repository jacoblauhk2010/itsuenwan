/* ============================================================
   Footer — 山水人文設計系統
   深墨藍背景，水墨裝飾，聯絡資訊
   ============================================================ */

import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-[oklch(0.12_0.05_240)] text-white overflow-hidden">
      {/* 裝飾水墨背景 */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[oklch(0.70_0.14_60)] via-[oklch(0.48_0.09_155)] to-[oklch(0.25_0.07_240)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* 品牌區 */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full border-2 border-[oklch(0.70_0.14_60)] flex items-center justify-center">
                <span
                  className="text-[oklch(0.70_0.14_60)] font-bold text-lg"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  荃
                </span>
              </div>
              <div>
                <div
                  className="text-white font-bold text-xl"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  荃優悠 2.0
                </div>
                <div className="text-[oklch(0.70_0.14_60)] text-xs tracking-widest">
                  時空穿梭荃灣
                </div>
              </div>
            </div>
            <p
              className="text-white/60 text-sm leading-relaxed max-w-xs"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              以輕鬆、務實方式貫穿不同時期香港的第一代衛星城市——荃灣。帶領公眾走進時間囊，一起探索荃灣的前世今生。
            </p>
            {/* 週年標記 */}
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 border border-[oklch(0.70_0.14_60/0.4)] rounded-sm">
              <span
                className="text-[oklch(0.70_0.14_60)] text-2xl font-black"
                style={{ fontFamily: "var(--font-number)" }}
              >
                65
              </span>
              <div>
                <div className="text-white/80 text-xs font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
                  週年紀念
                </div>
                <div className="text-white/40 text-xs" style={{ fontFamily: "var(--font-sans)" }}>
                  1961 — 2026
                </div>
              </div>
            </div>
          </div>

          {/* 快速連結 */}
          <div>
            <h4
              className="text-white font-bold text-base mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              快速導覽
            </h4>
            <ul className="space-y-3">
              {[
                { label: "關於荃優悠 2.0", href: "#about" },
                { label: "歷史時間軸", href: "#timeline" },
                { label: "AI 互動地圖", href: "#ai-map" },
                { label: "時空探索體驗", href: "#explore" },
                { label: "聯絡我們", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => {
                      const el = document.querySelector(link.href);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-white/60 hover:text-[oklch(0.70_0.14_60)] text-sm transition-colors duration-200 flex items-center gap-2"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    <span className="w-1 h-1 rounded-full bg-[oklch(0.70_0.14_60/0.5)]" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 聯絡資訊 */}
          <div>
            <h4
              className="text-white font-bold text-base mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              聯絡我們
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[oklch(0.70_0.14_60)] flex-shrink-0 mt-0.5" />
                <span
                  className="text-white/60 text-sm"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  香港新界荃灣區
                  <br />
                  Tsuen Wan District, N.T., Hong Kong
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[oklch(0.70_0.14_60)] flex-shrink-0" />
                <span
                  className="text-white/60 text-sm"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  info@tsuen-wan.hk
                </span>
              </li>
            </ul>

            {/* 社交媒體 */}
            <div className="mt-8">
              <p
                className="text-white/40 text-xs mb-3"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                關注我們
              </p>
              <div className="flex gap-3">
                {["Facebook", "Instagram", "YouTube"].map((social) => (
                  <button
                    key={social}
                    className="px-3 py-1.5 border border-white/20 rounded-sm text-white/60 text-xs hover:border-[oklch(0.70_0.14_60)] hover:text-[oklch(0.70_0.14_60)] transition-colors duration-200"
                    style={{ fontFamily: "var(--font-sans)" }}
                    onClick={() => {}}
                  >
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 底部版權 */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-white/30 text-xs"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            © 2026 荃優悠 2.0. 版權所有。慶祝荃灣建立衛星城市六十五週年。
          </p>
          <div className="flex items-center gap-2">
            <div className="w-4 h-px bg-[oklch(0.70_0.14_60/0.5)]" />
            <span
              className="text-[oklch(0.70_0.14_60/0.6)] text-xs tracking-widest"
              style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
            >
              Tsuen Wan · 1961 — 2026
            </span>
            <div className="w-4 h-px bg-[oklch(0.70_0.14_60/0.5)]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
