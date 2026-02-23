/* ============================================================
   AIMapSection — 山水人文設計系統
   AI 地圖展示，互動地標標記，Google Maps 整合
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import { MapPin, X } from "lucide-react";
import { MapView } from "@/components/Map";

const AI_MAP_IMAGE =
  "https://private-us-east-1.manuscdn.com/sessionFile/9PQAy5NytAO3Q24gIMpw0k/sandbox/XIzdnC0EvU9UrUDFHvoVuA-img-3_1771835367000_na1fn_YWktbWFwLXZpc3VhbA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOVBRQXk1Tnl0QU8zUTI0Z0lNcHcway9zYW5kYm94L1hJemRuQzBFdlU5VXJVREZIdm9WdUEtaW1nLTNfMTc3MTgzNTM2NzAwMF9uYTFmbl9ZV2t0YldGd0xYWnBjM1ZoYkEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=u9-fx0kOWgYpARyqQ3g92mGpwyCeHG41WC4chFiYmb1whdvsC4xTfROVPc5-1zKd1ymh9PR6ZT3w~z8eHRE08Rv6oEg-EvlBOnfn7~wurzLt1tggQccpNoiymKQ-uXzmxJKjobkDomX6raJukFNLs10EsMCbAtIZm~3YxhuIcdu2AYC1mw-0RxavJEOqhW378pq6Nl8DjKtqlcoEBfI1CNppl6lEodLz4s3o~Ky5m1uV3UO-8UxJi65MieZgnnBgHiCZ0Tzb9wGgX8KZgdaKbMAAsv29dbIXRQWWlrWdKF3MMDdYKp~UOvAH0Z8w-cDtuVopO-yjfzHGnrjEm-ksKw__";

const landmarks = [
  {
    id: 1,
    name: "三棟屋博物館",
    nameEn: "Sam Tung Uk Museum",
    era: "1786年建立",
    desc: "荃灣最重要的客家圍村遺址，完整保留了清代客家建築風格，現為香港法定古蹟。",
    lat: 22.3727,
    lng: 114.1127,
    type: "heritage",
  },
  {
    id: 2,
    name: "南豐紗廠",
    nameEn: "The Mills",
    era: "1950年代工廠",
    desc: "香港最後一批紡織廠之一，現已活化為集零售、餐飲、文化藝術於一身的創意空間，是荃灣工業遺產的象徵。",
    lat: 22.3732,
    lng: 114.1196,
    type: "culture",
  },
  {
    id: 3,
    name: "荃灣海濱公園",
    nameEn: "Tsuen Wan Waterfront Park",
    era: "現代設施",
    desc: "荃灣填海而成的海濱休憩空間，可欣賞青馬大橋全景，是市民休閒的好去處。",
    lat: 22.3697,
    lng: 114.1108,
    type: "leisure",
  },
  {
    id: 4,
    name: "荃灣廣場",
    nameEn: "Tsuen Wan Plaza",
    era: "1990年代",
    desc: "荃灣區最大型的購物中心之一，見證荃灣從工業城市轉型為現代商業中心的歷程。",
    lat: 22.3715,
    lng: 114.1175,
    type: "modern",
  },
  {
    id: 5,
    name: "圓玄學院",
    nameEn: "Yuen Yuen Institute",
    era: "1950年建立",
    desc: "融合儒、釋、道三教的宗教文化場所，建築宏偉，是荃灣著名的宗教及旅遊景點。",
    lat: 22.3850,
    lng: 114.1050,
    type: "heritage",
  },
  {
    id: 6,
    name: "荃灣站",
    nameEn: "Tsuen Wan MTR Station",
    era: "1982年通車",
    desc: "荃灣綫的終點站，1982 年通車，令荃灣居民往來市區更為便捷，是荃灣現代化的重要里程碑。",
    lat: 22.3722,
    lng: 114.1172,
    type: "transport",
  },
];

const typeColors: Record<string, string> = {
  heritage: "oklch(0.70 0.14 60)",
  culture: "oklch(0.48 0.09 155)",
  leisure: "oklch(0.55 0.08 200)",
  modern: "oklch(0.25 0.07 240)",
  transport: "oklch(0.60 0.12 300)",
};

const typeLabels: Record<string, string> = {
  heritage: "歷史遺產",
  culture: "文化藝術",
  leisure: "休閒娛樂",
  modern: "現代發展",
  transport: "交通設施",
};

export default function AIMapSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [selectedLandmark, setSelectedLandmark] = useState<(typeof landmarks)[0] | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [activeTab, setActiveTab] = useState<"map" | "visual">("map");
  const markersRef = useRef<google.maps.Marker[]>([]);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMapReady = (map: google.maps.Map) => {
    mapInstanceRef.current = map;
    setMapReady(true);

    // 設定地圖樣式
    map.setOptions({
      styles: [
        { elementType: "geometry", stylers: [{ color: "#1a2744" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#1a2744" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#d4a017" }] },
        { featureType: "water", elementType: "geometry", stylers: [{ color: "#0e1a35" }] },
        { featureType: "road", elementType: "geometry", stylers: [{ color: "#2a3f6f" }] },
        { featureType: "road.arterial", elementType: "geometry", stylers: [{ color: "#3a5080" }] },
        { featureType: "poi", elementType: "geometry", stylers: [{ color: "#1e3050" }] },
        { featureType: "transit", elementType: "geometry", stylers: [{ color: "#2a4070" }] },
        { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#1a2f50" }] },
      ],
    });

    // 添加地標標記
    landmarks.forEach((lm) => {
      const color = typeColors[lm.type] || "oklch(0.70 0.14 60)";
      const marker = new google.maps.Marker({
        position: { lat: lm.lat, lng: lm.lng },
        map,
        title: lm.name,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: "#E8923A",
          fillOpacity: 0.9,
          strokeColor: "#ffffff",
          strokeWeight: 2,
        },
      });

      marker.addListener("click", () => {
        setSelectedLandmark(lm);
      });

      markersRef.current.push(marker);
    });
  };

  return (
    <section id="ai-map" ref={sectionRef} className="relative py-24 bg-[oklch(0.97_0.01_90)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 標題 */}
        <div
          className={`mb-12 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-[oklch(0.70_0.14_60)]" />
            <span
              className="text-[oklch(0.70_0.14_60)] text-sm font-semibold tracking-[0.25em]"
              style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
            >
              AI Map · 人工智能地圖
            </span>
          </div>
          <h2
            className="text-4xl sm:text-5xl font-black text-[oklch(0.18_0.05_240)] leading-tight"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            探索荃灣
            <span className="text-[oklch(0.25_0.07_240)]"> AI 互動地圖</span>
          </h2>
          <p
            className="mt-4 text-[oklch(0.45_0.04_240)] text-base max-w-2xl"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            首度以 AI 方式加入不同年代的荃灣地標，點擊地圖標記即可探索每個地點的歷史故事。
          </p>
        </div>

        {/* 切換標籤 */}
        <div className="flex gap-2 mb-6">
          {[
            { key: "map", label: "互動地圖" },
            { key: "visual", label: "AI 視覺地圖" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as "map" | "visual")}
              className={`px-5 py-2 text-sm font-semibold rounded-sm transition-all duration-200 ${
                activeTab === tab.key
                  ? "bg-[oklch(0.25_0.07_240)] text-white"
                  : "bg-white text-[oklch(0.45_0.04_240)] border border-[oklch(0.88_0.02_240)] hover:border-[oklch(0.25_0.07_240)]"
              }`}
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 地圖容器 */}
        <div
          className={`relative rounded-lg overflow-hidden shadow-2xl transition-all duration-1000 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
          style={{ transitionDelay: "0.3s" }}
        >
          {activeTab === "map" ? (
            <div className="relative h-[500px] lg:h-[600px]">
              <MapView
                onMapReady={handleMapReady}
                className="w-full h-full"
                initialCenter={{ lat: 22.3722, lng: 114.1172 }}
                initialZoom={14}
              />
              {/* 地圖說明覆蓋 */}
              <div className="absolute top-4 left-4 bg-[oklch(0.15_0.05_240/0.9)] backdrop-blur-sm rounded-sm p-3 max-w-xs">
                <p className="text-white text-xs font-semibold mb-2" style={{ fontFamily: "var(--font-serif)" }}>
                  荃灣地標導覽
                </p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(typeLabels).map(([key, label]) => (
                    <div key={key} className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-[oklch(0.70_0.14_60)]" />
                      <span className="text-white/70 text-xs" style={{ fontFamily: "var(--font-sans)" }}>
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="relative h-[500px] lg:h-[600px]">
              <img
                src={AI_MAP_IMAGE}
                alt="AI 荃灣地圖視覺化"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.15_0.05_240/0.6)] to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-lg font-bold" style={{ fontFamily: "var(--font-serif)" }}>
                  AI 生成荃灣全域視覺地圖
                </p>
                <p className="text-sm text-white/70 mt-1" style={{ fontFamily: "var(--font-sans)" }}>
                  結合歷史數據與現代地理資訊，重現荃灣的空間記憶
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 地標列表 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {landmarks.map((lm, i) => (
            <button
              key={lm.id}
              onClick={() => {
                setSelectedLandmark(lm);
                if (mapInstanceRef.current && activeTab === "map") {
                  mapInstanceRef.current.panTo({ lat: lm.lat, lng: lm.lng });
                  mapInstanceRef.current.setZoom(16);
                }
              }}
              className={`float-card text-left p-4 rounded-sm border transition-all duration-200 ${
                selectedLandmark?.id === lm.id
                  ? "border-[oklch(0.70_0.14_60)] bg-[oklch(0.70_0.14_60/0.05)]"
                  : "border-[oklch(0.88_0.02_240)] bg-white hover:border-[oklch(0.70_0.14_60/0.5)]"
              } transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${0.4 + i * 0.08}s` }}
            >
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: typeColors[lm.type] }}
                />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="font-bold text-[oklch(0.18_0.05_240)] text-sm"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {lm.name}
                    </span>
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-sm"
                      style={{
                        backgroundColor: `${typeColors[lm.type].replace(")", "/0.1)")}`,
                        color: typeColors[lm.type],
                        fontFamily: "var(--font-sans)",
                      }}
                    >
                      {typeLabels[lm.type]}
                    </span>
                  </div>
                  <p className="text-[oklch(0.60_0.04_240)] text-xs" style={{ fontFamily: "var(--font-sans)" }}>
                    {lm.era}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 地標詳情彈窗 */}
      {selectedLandmark && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setSelectedLandmark(null)}
              className="absolute top-4 right-4 text-[oklch(0.60_0.04_240)] hover:text-[oklch(0.18_0.05_240)]"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={20} style={{ color: typeColors[selectedLandmark.type] }} />
              <span
                className="text-xs px-2 py-0.5 rounded-sm font-semibold"
                style={{
                  backgroundColor: `${typeColors[selectedLandmark.type].replace(")", "/0.1)")}`,
                  color: typeColors[selectedLandmark.type],
                }}
              >
                {typeLabels[selectedLandmark.type]}
              </span>
            </div>
            <h3
              className="text-2xl font-black text-[oklch(0.18_0.05_240)] mb-1"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {selectedLandmark.name}
            </h3>
            <p
              className="text-[oklch(0.60_0.04_240)] text-sm mb-3 italic"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {selectedLandmark.nameEn} · {selectedLandmark.era}
            </p>
            <p
              className="text-[oklch(0.40_0.04_240)] text-sm leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {selectedLandmark.desc}
            </p>
            <div
              className="mt-4 h-0.5 w-12 rounded-full"
              style={{ backgroundColor: typeColors[selectedLandmark.type] }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
