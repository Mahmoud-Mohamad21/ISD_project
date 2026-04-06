import React, { useState, useEffect } from "react";
import UserThreeScene from "../scenes/UserThreeScene";

import stores from "../images/stores.jpg";
import stores2 from "../images/stores2.jpg";
import stores3 from "../images/stores3.jpg";

import sushi from "../images/sushi.jpg";
import ardu from "../images/ardu.jpg";
import makup from "../images/makup.jpg";

// ─── Local data ───────────────────────────────────────────────────────────────

const STORE_CARDS = [
  {
    image: stores,
    fallbackBg: "#FAEEDA",
    fallbackEmoji: "🍎",
    name: "Rockets",
    meta: "Sporting Goods · 312 products",
    badge: "Top seller",
    badgeType: "top",
  },
  {
    image: stores2,
    fallbackBg: "#E1F5EE",
    fallbackEmoji: "🏺",
    name: "Filmora",
    meta: "Fashion · 87 products",
    badge: "New",
    badgeType: "new",
  },
  {
    image: stores3,
    fallbackBg: "#EEEDFE",
    fallbackEmoji: "🧣",
    name: "Moustache",
    meta: "Fashion Shop · 540 products",
    badge: "Top seller",
    badgeType: "top",
  },
];

const PRODUCT_CARDS = [
  {
    image: sushi,
    fallbackBg: "#FAECE7",
    fallbackEmoji: "🍣",
    name: "Sushi Set",
    price: "$12",
  },
  {
    image: ardu,
    fallbackBg: "#E1F5EE",
    fallbackEmoji: "🤖",
    name: "Arduino Kit",
    price: "$24",
  },
  {
    image: makup,
    fallbackBg: "#EEEDFE",
    fallbackEmoji: "💄",
    name: "Makeup Set",
    price: "$18",
  },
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

function CardImage({
  src,
  alt,
  fallbackBg,
  fallbackEmoji,
  width,
  height,
  borderRadius = 0,
}) {
  const [errored, setErrored] = useState(!src);
  const base = { width, height, borderRadius, display: "block", flexShrink: 0 };
  if (!errored && src) {
    return (
      <img
        src={src}
        alt={alt}
        onError={() => setErrored(true)}
        style={{ ...base, objectFit: "cover" }}
      />
    );
  }
  return (
    <div
      style={{
        ...base,
        background: fallbackBg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: Math.round(Math.min(width, height) * 0.42),
      }}
    >
      {fallbackEmoji}
    </div>
  );
}

// ─── StoreCard ────────────────────────────────────────────────────────────────

function StoreCard({ card, t, index, isMobile }) {
  const [hovered, setHovered] = useState(false);

  const badgeStyle =
    card.badgeType === "new"
      ? { background: "rgba(29,158,117,0.13)", color: "#0b5e47" }
      : { background: `rgba(${t.accentRGB},0.11)`, color: t.accent };

  const animKey = isMobile
    ? `uh-fadeInUp 0.5s ease ${0.2 + index * 0.1}s both`
    : `uh-slideInRight 0.5s ease ${0.3 + index * 0.12}s both`;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: hovered
          ? `linear-gradient(135deg, ${t.surface} 0%, rgba(${t.accentRGB},0.04) 100%)`
          : t.surface,
        border: `0.5px solid ${hovered ? `rgba(${t.accentRGB},0.35)` : t.border}`,
        borderRadius: 10,
        padding: isMobile ? "9px 11px" : "11px 13px",
        animation: animKey,
        position: "relative",
        overflow: "hidden",
        transition:
          "border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease",
        transform: hovered ? "translateY(-1px)" : "none",
        boxShadow: hovered
          ? `0 8px 32px rgba(${t.accentRGB},0.12), 0 2px 8px rgba(0,0,0,0.06)`
          : `0 1px 4px rgba(0,0,0,0.04)`,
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
          background: `linear-gradient(to bottom, ${t.accent2}, ${t.accent})`,
          borderRadius: "10px 0 0 10px",
          transition: "width 0.22s ease",
        }}
      />

      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 8,
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <CardImage
          src={card.image}
          alt={card.name}
          fallbackBg={card.fallbackBg}
          fallbackEmoji={card.fallbackEmoji}
          width={40}
          height={40}
          borderRadius={8}
        />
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
            fontFamily: "'IBM Plex Mono', monospace",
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
            fontFamily: "'IBM Plex Mono', monospace",
          }}
        >
          {card.meta}
        </div>
      </div>

      <span
        style={{
          fontSize: 9,
          fontWeight: 700,
          padding: "2px 8px",
          borderRadius: 10,
          whiteSpace: "nowrap",
          flexShrink: 0,
          letterSpacing: "0.07em",
          textTransform: "uppercase",
          fontFamily: "'IBM Plex Mono', monospace",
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
    ? `uh-fadeInUp 0.5s ease ${0.35 + index * 0.1}s both`
    : `uh-slideInRight 0.5s ease ${0.6 + index * 0.1}s both`;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: t.surface,
        border: `0.5px solid ${hovered ? `rgba(${t.accentRGB},0.35)` : t.border}`,
        borderRadius: 10,
        padding: 9,
        textAlign: "center",
        animation: animKey,
        transition:
          "border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease",
        transform: hovered ? "translateY(-2px) scale(1.015)" : "none",
        boxShadow: hovered
          ? `0 12px 36px rgba(${t.accentRGB},0.14), 0 2px 8px rgba(0,0,0,0.06)`
          : `0 1px 4px rgba(0,0,0,0.04)`,
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          width: "100%",
          aspectRatio: "1",
          borderRadius: 7,
          overflow: "hidden",
          marginBottom: 7,
          transition: "transform 0.3s ease",
          transform: hovered ? "scale(1.04)" : "scale(1)",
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
            fontSize: 28,
            borderRadius: 7,
          }}
        >
          {card.fallbackEmoji}
        </div>
      </div>

      <div
        style={{
          fontSize: 10,
          color: t.textMid,
          marginBottom: 2,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          letterSpacing: "0.04em",
          fontFamily: "'IBM Plex Mono', monospace",
        }}
      >
        {card.name}
      </div>
      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: t.text,
          letterSpacing: "0.03em",
          fontFamily: "'IBM Plex Mono', monospace",
        }}
      >
        {card.price}
      </div>
    </div>
  );
}

// ─── UserHome ─────────────────────────────────────────────────────────────────

export default function UserHome({ t, user, setPage }) {
  const isMobile = useMaxWidth(768);
  const isTablet = useMaxWidth(1024);

  // Slightly tightened padding
  const leftPad = isMobile
    ? "32px 16px"
    : isTablet
      ? "0 44px"
      : "0 clamp(40px, 6vw, 80px)";
  const leftMax = isMobile ? "100%" : 520;

  const rightPL = isMobile ? 16 : isTablet ? 40 : 52;
  const rightPR = isMobile ? 16 : isTablet ? 24 : "clamp(28px, 5vw, 68px)";

  return (
    <div style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap');
 
        @keyframes uh-fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes uh-slideInRight {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      <div
        style={{
          position: "relative",
          minHeight: "100vh",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          alignItems: "center",
        }}
      >
        <UserThreeScene t={t} />

        {/* ── LEFT ── */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: leftPad,
            maxWidth: leftMax,
          }}
        >
          {/* Welcome tag */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                width: 22,
                height: 1,
                background: `linear-gradient(90deg, transparent, ${t.accent})`,
              }}
            />
            <span
              style={{
                fontSize: 9,
                fontWeight: 500,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: t.accent,
              }}
            >
              Welcome back
            </span>
          </div>

          {/* Headline — Cormorant for serif contrast against mono body */}
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2rem, 4.5vw, 3.6rem)",
              fontWeight: 300,
              color: t.text,
              lineHeight: 1.14,
              marginBottom: 14,
              letterSpacing: "-0.01em",
            }}
          >
            Hello,{" "}
            <em style={{ fontStyle: "italic", color: t.accent }}>
              {user?.name || "Shopper"}
            </em>
            .
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 11,
              color: t.textMid,
              maxWidth: 340,
              lineHeight: 1.9,
              marginBottom: 26,
              letterSpacing: "0.04em",
              fontWeight: 300,
            }}
          >
            Your personal marketplace awaits. Discover new finds, revisit
            favorites, and track your orders.
          </p>

          {/* CTA buttons */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              onClick={() => setPage("Marketplace")}
              style={{
                background: `linear-gradient(135deg, ${t.accent2} 0%, ${t.accent} 60%)`,
                color: "#fff",
                border: "none",
                borderRadius: 3,
                padding: "10px 24px",
                fontFamily: "'IBM Plex Mono', monospace",
                fontWeight: 600,
                fontSize: 9,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                cursor: "pointer",
                boxShadow: `0 6px 24px ${t.glow}`,
                transition: "opacity 0.2s, transform 0.2s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.88";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
                e.currentTarget.style.transform = "none";
              }}
            >
              Shop Now
            </button>

            <button
              onClick={() => setPage("Orders")}
              style={{
                background: "none",
                border: `1px solid ${t.border}`,
                borderRadius: 3,
                color: t.textMid,
                padding: "10px 20px",
                fontFamily: "'IBM Plex Mono', monospace",
                fontWeight: 500,
                fontSize: 9,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = t.accent;
                e.currentTarget.style.borderColor = `rgba(${t.accentRGB},0.4)`;
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = t.textMid;
                e.currentTarget.style.borderColor = t.border;
                e.currentTarget.style.transform = "none";
              }}
            >
              My Orders
            </button>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            paddingLeft: rightPL,
            paddingRight: rightPR,
            paddingTop: isMobile ? 0 : 44,
            paddingBottom: isMobile ? 48 : 72,
            display: "flex",
            flexDirection: "column",
            gap: 9,
            justifyContent: "center",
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
              gap: 9,
              marginTop: 4,
            }}
          >
            {PRODUCT_CARDS.map((card, i) => (
              <ProductCard
                key={card.name}
                card={card}
                t={t}
                index={i}
                isMobile={isMobile}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
