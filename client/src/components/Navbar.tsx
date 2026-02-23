/* ============================================================
   Navbar — 山水人文設計系統
   固定頂部導航，半透明墨藍背景，毛筆裝飾線
   ============================================================ */

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "關於荃優悠", href: "#about" },
  { label: "歷史時間軸", href: "#timeline" },
  { label: "AI 地圖", href: "#ai-map" },
  { label: "時空探索", href: "#explore" },
  { label: "聯絡我們", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[oklch(0.15_0.05_240/0.95)] backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-[oklch(0.70_0.14_60)] flex items-center justify-center">
              <span
                className="text-[oklch(0.70_0.14_60)] font-bold text-sm"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                荃
              </span>
            </div>
            <div>
              <div
                className="text-white font-bold text-lg leading-tight"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                荃優悠 2.0
              </div>
              <div className="text-[oklch(0.70_0.14_60)] text-xs tracking-widest">
                時空穿梭荃灣
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-white/80 hover:text-[oklch(0.70_0.14_60)] text-sm font-medium transition-colors duration-200 relative group"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[oklch(0.70_0.14_60)] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
            <button
              onClick={() => handleNavClick("#explore")}
              className="px-5 py-2 rounded-sm bg-[oklch(0.70_0.14_60)] text-white text-sm font-semibold hover:bg-[oklch(0.65_0.14_60)] transition-colors duration-200"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              立即探索
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[oklch(0.15_0.05_240/0.98)] backdrop-blur-md border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left text-white/80 hover:text-[oklch(0.70_0.14_60)] py-2 text-base transition-colors"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("#explore")}
              className="w-full mt-2 px-5 py-3 bg-[oklch(0.70_0.14_60)] text-white font-semibold rounded-sm"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              立即探索
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
