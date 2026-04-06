import React, { useEffect, useState } from "react";
import AdminThreeScene from "../scenes/AdminThreeScene";
import WatchDemoModal from "../components/WatchDemoModal";

import store1 from "../images/1775411748692.webp";
import store2 from "../images/1775411748683.jpg";
import store3 from "../images/1775411748675.png";

import product1 from "../images/1775411029543.jpg";
import product2 from "../images/1775411029534.jpg";
import product3 from "../images/1775411029520.png";

// ─── Data ─────────────────────────────────────────────────────────────────────

const STORE_CARDS = [
  {
    image: store1,
    fallbackBg: "#FAEEDA",
    fallbackEmoji: "🍎",
    name: "Max's Market",
    meta: "Sporting Goods · 312 products",
    badge: "Top seller",
    badgeType: "top",
  },
  {
    image: store2,
    fallbackBg: "#E1F5EE",
    fallbackEmoji: "🏺",
    name: "Leo's Lab",
    meta: "Electronics · 87 products",
    badge: "New",
    badgeType: "new",
  },
  {
    image: store3,
    fallbackBg: "#EEEDFE",
    fallbackEmoji: "🧣",
    name: "Tomas's Teas",
    meta: "Coffee Shop · 540 products",
    badge: "Top seller",
    badgeType: "top",
  },
];

const PRODUCT_CARDS = [
  { image: product1, fallbackBg: "#FAECE7", fallbackEmoji: "👜" },
  { image: product2, fallbackBg: "#E1F5EE", fallbackEmoji: "☕" },
  { image: product3, fallbackBg: "#EEEDFE", fallbackEmoji: "🧤" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function useMaxWidth(bp) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= bp,
  );
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${bp}px)`);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener("change", handler);
    setMatches(mq.matches);
    return () => mq.removeEventListener("change", handler);
  }, [bp]);
  return matches;
}

// ─── StoreCard ────────────────────────────────────────────────────────────────

function StoreCard({ card, t, index, isMobile }) {
  const [hovered, setHovered] = useState(false);

  const badgeStyle =
    card.badgeType === "new"
      ? { background: "rgba(29,158,117,0.13)", color: "#0b5e47" }
      : { background: `rgba(${t.accentRGB},0.11)`, color: t.accent };

  const animKey = isMobile
    ? `ah-fadeInUp 0.5s ease ${0.2 + index * 0.1}s both`
    : `ah-slideInRight 0.5s ease ${0.3 + index * 0.12}s both`;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: hovered
          ? `linear-gradient(135deg, ${t.surface} 0%, rgba(${t.accentRGB},0.04) 100%)`
          : t.surface,
        border: `0.5px solid ${hovered ? `rgba(${t.accentRGB},0.35)` : t.border}`,
        borderRadius: 8,
        padding: isMobile ? "8px 10px" : "10px 12px",
        animation: animKey,
        position: "relative",
        overflow: "hidden",
        transition:
          "border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease",
        transform: hovered ? "translateY(-1px)" : "none",
        boxShadow: hovered
          ? `0 6px 24px rgba(${t.accentRGB},0.12), 0 2px 6px rgba(0,0,0,0.06)`
          : `0 1px 3px rgba(0,0,0,0.04)`,
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        cursor: "pointer",
      }}
    >
      {/* Left accent bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: hovered ? 3 : 0,
          background: `linear-gradient(to bottom, ${t.accent2 ?? t.accent}, ${t.accent})`,
          borderRadius: "8px 0 0 8px",
          transition: "width 0.22s ease",
        }}
      />

      {/* Store image */}
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 6,
          overflow: "hidden",
          flexShrink: 0,
          background: card.fallbackBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={card.image}
          alt={card.name}
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.nextSibling.style.display = "flex";
          }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        <div
          style={{
            display: "none",
            width: "100%",
            height: "100%",
            background: card.fallbackBg,
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
          }}
        >
          {card.fallbackEmoji}
        </div>
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: t.text,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            letterSpacing: "0.02em",
          }}
        >
          {card.name}
        </div>
        <div
          style={{
            fontSize: 10,
            color: t.textMid,
            marginTop: 2,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            letterSpacing: "0.03em",
          }}
        >
          {card.meta}
        </div>
      </div>

      <span
        style={{
          fontSize: 9,
          fontWeight: 700,
          padding: "2px 7px",
          borderRadius: 8,
          whiteSpace: "nowrap",
          flexShrink: 0,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          ...badgeStyle,
        }}
      >
        {card.badge}
      </span>
    </div>
  );
}

// ─── ProductCard ──────────────────────────────────────────────────────────────

function ProductCard({ card, t, index, isMobile }) {
  const [hovered, setHovered] = useState(false);

  const animKey = isMobile
    ? `ah-fadeInUp 0.5s ease ${0.35 + index * 0.1}s both`
    : `ah-slideInRight 0.5s ease ${0.6 + index * 0.1}s both`;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: t.surface,
        border: `0.5px solid ${hovered ? `rgba(${t.accentRGB},0.35)` : t.border}`,
        borderRadius: 8,
        padding: 8,
        textAlign: "center",
        animation: animKey,
        transition:
          "border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease",
        transform: hovered ? "translateY(-2px) scale(1.015)" : "none",
        boxShadow: hovered
          ? `0 10px 28px rgba(${t.accentRGB},0.14), 0 2px 6px rgba(0,0,0,0.06)`
          : `0 1px 3px rgba(0,0,0,0.04)`,
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          width: "100%",
          aspectRatio: "1",
          borderRadius: 5,
          overflow: "hidden",
          transition: "transform 0.3s ease",
          transform: hovered ? "scale(1.04)" : "scale(1)",
        }}
      >
        <img
          src={card.image}
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.nextSibling.style.display = "flex";
          }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        <div
          style={{
            display: "none",
            width: "100%",
            height: "100%",
            background: card.fallbackBg,
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            borderRadius: 5,
          }}
        >
          {card.fallbackEmoji}
        </div>
      </div>
    </div>
  );
}

// ─── AdminHome ────────────────────────────────────────────────────────────────

export default function AdminHome({ t }) {
  const [showDemo, setShowDemo] = useState(false);
  const isMobile = useMaxWidth(768);
  const isTablet = useMaxWidth(1024);

  // Moderately compact padding
  const leftPL = isMobile ? 16 : isTablet ? 28 : "clamp(28px, 5vw, 72px)";
  const leftPR = isMobile ? 16 : isTablet ? 20 : 28;
  const leftPT = isMobile ? 16 : 16;
  const leftPB = isMobile ? 20 : 56;

  const rightPL = isMobile ? 16 : 36;
  const rightPR = isMobile ? 16 : isTablet ? 20 : "clamp(20px, 3vw, 48px)";
  const rightPT = isMobile ? 0 : 32;
  const rightPB = isMobile ? 36 : 56;

  return (
    <div style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap');
 
        @keyframes ah-fadeInUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes ah-slideInRight {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      <div
        style={{
          position: "relative",
          minHeight: isMobile ? "auto" : 440,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          alignItems: isMobile ? "flex-start" : "center",
          color: t.text,
        }}
      >
        <AdminThreeScene t={t} />

        {/* ── LEFT ── */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            paddingLeft: leftPL,
            paddingRight: leftPR,
            paddingTop: leftPT,
            paddingBottom: leftPB,
          }}
        >
          {/* Label */}
          <div
            style={{
              fontSize: 9,
              color: t.accent,
              letterSpacing: "0.28em",
              marginBottom: 12,
              opacity: 0.85,
            }}
          >
            {">"} ADMIN.DASHBOARD
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: "clamp(1.55rem, 3vw, 2.6rem)",
              fontWeight: 300,
              color: t.text,
              lineHeight: 1.2,
              marginBottom: 10,
              letterSpacing: "-0.01em",
            }}
          >
            Store{" "}
            <em
              style={{ color: t.accent, fontStyle: "italic", fontWeight: 400 }}
            >
              Command
            </em>
            <br />
            Center.
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 11,
              color: t.textMid,
              maxWidth: 300,
              lineHeight: 1.85,
              letterSpacing: "0.04em",
              fontWeight: 300,
              marginBottom: 14,
            }}
          >
            Monitor performance, manage listings, and track orders with
            precision.
          </p>

          {/* Avatar + trust row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginTop: 14,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              {[
                { initial: "A", color: "#7C6FCD" },
                { initial: "M", color: "#4CAF8F" },
                { initial: "R", color: "#E05C4B" },
                { initial: "J", color: "#4A90D9" },
                { initial: "S", color: "#E8A838" },
              ].map((av, i) => (
                <div
                  key={i}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: av.color,
                    border: `2px solid ${t.bg}`,
                    marginLeft: i === 0 ? 0 : -8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    fontWeight: 700,
                    color: "#fff",
                    zIndex: 5 - i,
                    position: "relative",
                  }}
                >
                  {av.initial}
                </div>
              ))}
            </div>

            <div
              style={{
                width: 1,
                height: 24,
                background: `rgba(${t.accentRGB}, 0.22)`,
              }}
            />

            <div
              style={{
                fontSize: 10,
                color: t.textMid,
                lineHeight: 1.5,
                letterSpacing: "0.03em",
              }}
            >
              Trusted by{" "}
              <strong style={{ color: t.text, fontWeight: 600 }}>
                120k+ creators
              </strong>
            </div>
          </div>

          {/* Watch Demo button */}
          <button
            onClick={() => setShowDemo(true)}
            style={{
              marginTop: 20,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "none",
              border: `1px solid ${t.border}`,
              borderRadius: 3,
              padding: "8px 18px",
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 9,
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: t.accent,
              cursor: "pointer",
              transition: "all 0.22s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `rgba(${t.accentRGB},0.10)`;
              e.currentTarget.style.borderColor = `rgba(${t.accentRGB},0.55)`;
              e.currentTarget.style.boxShadow = `0 0 16px rgba(${t.accentRGB},0.18)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "none";
              e.currentTarget.style.borderColor = t.border;
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <svg width={12} height={12} viewBox="0 0 14 14" fill="none">
              <circle
                cx={7}
                cy={7}
                r={6.5}
                stroke={`rgba(${t.accentRGB},0.5)`}
                strokeWidth={1}
              />
              <polygon points="5.5,4.2 10,7 5.5,9.8" fill={t.accent} />
            </svg>
            Watch Demo
          </button>
        </div>

        {/* ── RIGHT ── */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            paddingLeft: rightPL,
            paddingRight: rightPR,
            paddingTop: rightPT,
            paddingBottom: rightPB,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            justifyContent: "center",
            maxWidth: 400,
            width: "100%",
            ...(isMobile ? {} : { justifySelf: "end" }),
          }}
        >
          {STORE_CARDS.map((card, i) => (
            <StoreCard
              key={card.name}
              card={card}
              t={t}
              index={i}
              isMobile={isMobile}
            />
          ))}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 8,
              marginTop: 4,
            }}
          >
            {PRODUCT_CARDS.map((card, i) => (
              <ProductCard
                key={i}
                card={card}
                t={t}
                index={i}
                isMobile={isMobile}
              />
            ))}
          </div>
        </div>
      </div>

      {showDemo && <WatchDemoModal t={t} onClose={() => setShowDemo(false)} />}
    </div>
  );
}
