import React, { useEffect, useState } from "react";
import GuestThreeScene from "../scenes/GuestThreeScene";
import store1 from "../images/store1.jpg";
import store2 from "../images/store2.jpg";
import store3 from "../images/store3.jpg";
import product1 from "../images/product1.jpg";
import product2 from "../images/product2.jpg";
import product3 from "../images/product3.jpg";

export const STORE_CARDS = [
  {
    image: store1,
    fallbackBg: "#FAEEDA",
    fallbackEmoji: "🍎",
    name: "Nike",
    meta: "Sporting Goods · 312 products",
    badge: "Top seller",
    badgeType: "top",
  },
  {
    image: store2,
    fallbackBg: "#E1F5EE",
    fallbackEmoji: "🏺",
    name: "Electros Lab",
    meta: "Electronics · 87 products",
    badge: "New",
    badgeType: "new",
  },
  {
    image: store3,
    fallbackBg: "#EEEDFE",
    fallbackEmoji: "🧣",
    name: "Greens",
    meta: "Coffee Shop · 540 products",
    badge: "Top seller",
    badgeType: "top",
  },
];

export const PRODUCT_CARDS = [
  {
    image: product1,
    fallbackBg: "#FAECE7",
    fallbackEmoji: "👜",
    name: "Linen tote",
    price: "$7",
  },
  {
    image: product2,
    fallbackBg: "#E1F5EE",
    fallbackEmoji: "☕",
    name: "Ceramic mug",
    price: "$15",
  },
  {
    image: product3,
    fallbackBg: "#EEEDFE",
    fallbackEmoji: "🧤",
    name: "Knit scarf",
    price: "$9",
  },
];

const STATS = [
  { value: "2,400+", label: "Active stores" },
  { value: "140k", label: "Products" },
  { value: "18k", label: "Sellers" },
];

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

function StatPill({ value, label, t, index }) {
  return (
    <div
      style={{
        animation: `gh-fadeInUp 0.6s ease ${0.5 + index * 0.1}s both`,
        position: "relative",
        paddingRight: 20,
      }}
    >
      {/* Divider after each stat except last */}
      {index < STATS.length - 1 && (
        <span
          style={{
            position: "absolute",
            right: 0,
            top: "10%",
            height: "80%",
            width: "0.5px",
            background: `linear-gradient(to bottom, transparent, rgba(${t.accentRGB},0.3), transparent)`,
          }}
        />
      )}
      <div
        style={{
          fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
          fontWeight: 600,
          color: t.accent,
          lineHeight: 1,
          fontFamily: "'Jost', sans-serif",
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 11,
          color: t.textMid,
          marginTop: 3,
          letterSpacing: "0.06em",
          fontWeight: 300,
        }}
      >
        {label}
      </div>
    </div>
  );
}

function StoreCard({ card, t, index, isMobile }) {
  const [hovered, setHovered] = useState(false);

  const badgeStyle =
    card.badgeType === "new"
      ? { background: "rgba(29,158,117,0.13)", color: "#0b5e47" }
      : { background: `rgba(${t.accentRGB},0.11)`, color: t.accent };

  const animKey = isMobile
    ? `gh-fadeInUp 0.5s ease ${0.2 + index * 0.1}s both`
    : `gh-slideInRight 0.5s ease ${0.3 + index * 0.12}s both`;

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
        padding: isMobile ? "10px 12px" : "12px 14px",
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
      {/* Left accent bar — slides in on hover */}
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
          width: 44,
          height: 44,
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
          width={44}
          height={44}
          borderRadius={8}
        />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: t.text,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            letterSpacing: "0.01em",
          }}
        >
          {card.name}
        </div>
        <div
          style={{
            fontSize: 11,
            color: t.textMid,
            marginTop: 2,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            letterSpacing: "0.02em",
          }}
        >
          {card.meta}
        </div>
      </div>

      <span
        style={{
          fontSize: 10,
          fontWeight: 600,
          padding: "3px 9px",
          borderRadius: 10,
          whiteSpace: "nowrap",
          flexShrink: 0,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          ...badgeStyle,
        }}
      >
        {card.badge}
      </span>
    </div>
  );
}

function ProductCard({ card, t, index, isMobile }) {
  const [hovered, setHovered] = useState(false);

  const animKey = isMobile
    ? `gh-fadeInUp 0.5s ease ${0.35 + index * 0.1}s both`
    : `gh-slideInRight 0.5s ease ${0.6 + index * 0.1}s both`;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: t.surface,
        border: `0.5px solid ${hovered ? `rgba(${t.accentRGB},0.35)` : t.border}`,
        borderRadius: 10,
        padding: 10,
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
          marginBottom: 8,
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
          fontSize: 11,
          color: t.textMid,
          marginBottom: 3,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          letterSpacing: "0.03em",
        }}
      >
        {card.name}
      </div>
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: t.text,
          letterSpacing: "0.02em",
        }}
      >
        {card.price}
      </div>
    </div>
  );
}

export default function GuestHome({ t, darkMode, setPage }) {
  const isMobile = useMaxWidth(768);
  const isTablet = useMaxWidth(1024);

  const leftPL = isMobile ? 20 : isTablet ? 40 : "clamp(40px, 8vw, 120px)";
  const leftPR = isMobile ? 20 : isTablet ? 28 : 40;
  const leftPT = isMobile ? 20 : 20;
  const leftPB = isMobile ? 24 : 80;

  const rightPL = isMobile ? 20 : 120;
  const rightPR = isMobile ? 20 : isTablet ? 28 : "clamp(32px, 6vw, 80px)";
  const rightPT = isMobile ? 0 : 50;
  const rightPB = isMobile ? 56 : 80;

  return (
    <div style={{ fontFamily: "'Jost', sans-serif" }}>
      <style>{`
        @keyframes gh-fadeInUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes gh-slideInRight {
          from { opacity: 0; transform: translateX(24px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes gh-scrollDot {
          0%   { transform: translateY(0);    opacity: 1; }
          60%  { transform: translateY(10px); opacity: 0; }
          61%  { transform: translateY(0);    opacity: 0; }
          100% { transform: translateY(0);    opacity: 1; }
        }
        @keyframes gh-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @media (max-width: 480px) {
          .gh-headline { font-size: 2.2rem !important; }
        }
        .gh-cta-primary:active { transform: scale(0.97) !important; }
        .gh-cta-secondary:active { transform: scale(0.97) !important; }
      `}</style>

      <div
        style={{
          position: "relative",
          minHeight: "100vh",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          alignItems: isMobile ? "flex-start" : "center",
          color: t.text,
        }}
      >
        <GuestThreeScene t={t} />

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
          {/* Tag — shimmer border */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              background: `rgba(${t.accentRGB},0.07)`,
              border: `0.5px solid rgba(${t.accentRGB},0.3)`,
              borderRadius: 20,
              padding: "5px 16px",
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.08em",
              color: t.accent,
              marginBottom: 20,
              animation: "gh-fadeInUp 0.5s ease 0.1s both",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* shimmer sweep */}
            <span
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(90deg, transparent 0%, rgba(${t.accentRGB},0.15) 50%, transparent 100%)`,
                backgroundSize: "200% 100%",
                animation: "gh-shimmer 2.8s linear infinite",
                pointerEvents: "none",
              }}
            />
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: t.accent,
                display: "inline-block",
                boxShadow: `0 0 6px ${t.accent}`,
              }}
            />
            Curated marketplace
          </div>

          {/* Headline */}
          <h1
            className="gh-headline"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.4rem, 5.5vw, 5rem)",
              fontWeight: 300,
              color: t.text,
              lineHeight: 1.08,
              marginBottom: 18,
              letterSpacing: "-0.02em",
              animation: "gh-fadeInUp 0.6s ease 0.2s both",
            }}
          >
            Browse&nbsp;
            <em
              style={{
                color: t.accent,
                fontStyle: "italic",
                textShadow: `0 0 40px rgba(${t.accentRGB},0.25)`,
              }}
            >
              Amazing
            </em>
            <br />
            Shops
          </h1>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              gap: isMobile ? 20 : 28,
              flexWrap: "wrap",
              marginBottom: 24,
              paddingBottom: 20,
              borderBottom: `0.5px solid ${t.border}`,
            }}
          >
            {STATS.map((s, i) => (
              <StatPill
                key={s.label}
                value={s.value}
                label={s.label}
                t={t}
                index={i}
              />
            ))}
          </div>

          {/* Description */}
          <p
            style={{
              fontSize: isMobile ? 13 : 14,
              color: t.textMid,
              margin: "0 0 32px",
              lineHeight: 1.85,
              letterSpacing: "0.03em",
              fontWeight: 300,
              maxWidth: 420,
              animation: "gh-fadeInUp 0.6s ease 0.4s both",
            }}
          >
            Browse curated collections from independent makers and creative
            brands. Discover unique pieces you won't find anywhere else, all in
            one place.
          </p>

          {/* CTA buttons */}
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              animation: "gh-fadeInUp 0.6s ease 0.5s both",
            }}
          >
            <button
              className="gh-cta-primary"
              onClick={() => setPage("Marketplace")}
              style={{
                background: `linear-gradient(135deg, ${t.accent2} 0%, ${t.accent} 60%)`,
                color: darkMode ? "#050402" : "#fff",
                border: "none",
                borderRadius: 6,
                padding: isMobile ? "11px 24px" : "12px 32px",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                cursor: "pointer",
                boxShadow: `0 6px 28px ${t.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`,
                transition: "opacity 0.2s, transform 0.2s, box-shadow 0.2s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.9";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = `0 10px 36px ${t.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = `0 6px 28px ${t.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`;
              }}
            >
              Explore marketplace
            </button>

            <button
              className="gh-cta-secondary"
              onClick={() => setPage("About")}
              style={{
                background: `rgba(${t.accentRGB},0.04)`,
                border: `0.5px solid ${t.border}`,
                borderRadius: 6,
                color: t.textMid,
                padding: isMobile ? "11px 20px" : "12px 28px",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = t.accent;
                e.currentTarget.style.borderColor = `rgba(${t.accentRGB},0.4)`;
                e.currentTarget.style.background = `rgba(${t.accentRGB},0.07)`;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = t.textMid;
                e.currentTarget.style.borderColor = t.border;
                e.currentTarget.style.background = `rgba(${t.accentRGB},0.04)`;
                e.currentTarget.style.transform = "none";
              }}
            >
              Sign In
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
            paddingTop: rightPT,
            paddingBottom: rightPB,
            display: "flex",
            flexDirection: "column",
            gap: 10,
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
              gap: 10,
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
