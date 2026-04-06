import React from "react";

export default function DemoVisual({ visual, t }) {
  const accent = t.accent;
  const accentRGB = t.accentRGB;
  const border = t.border;
  const text = t.text;
  const textMid = t.textMid;
  const bg2 = t.bg2;
  const surface = t.surface;

  const baseCard = {
    background: surface,
    border: `1px solid ${border}`,
    borderRadius: 3,
    padding: "14px 16px",
    fontFamily: "'Jost', sans-serif",
  };

  if (visual === "signup")
    return React.createElement(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 10,
          width: "100%",
        },
      },
      React.createElement(
        "div",
        { style: { ...baseCard } },
        React.createElement(
          "div",
          {
            style: {
              fontSize: 9,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: textMid,
              marginBottom: 10,
            },
          },
          "Create Account",
        ),
        ...[
          ["Your name", "Alex Rivera"],
          ["Email address", "alex@example.com"],
          ["Password", "••••••••"],
        ].map(([label, val]) =>
          React.createElement(
            "div",
            { key: label, style: { marginBottom: 8 } },
            React.createElement(
              "div",
              {
                style: {
                  fontSize: 9,
                  color: textMid,
                  letterSpacing: "0.1em",
                  marginBottom: 4,
                },
              },
              label,
            ),
            React.createElement(
              "div",
              {
                style: {
                  background: bg2,
                  border: `1px solid ${border}`,
                  borderRadius: 2,
                  padding: "7px 10px",
                  fontSize: 11,
                  color: text,
                },
              },
              val,
            ),
          ),
        ),
        React.createElement(
          "div",
          { style: { display: "flex", gap: 8, marginTop: 4 } },
          ...[
            ["Shop Products", "user"],
            ["Sell Products", "admin"],
          ].map(([label, role]) =>
            React.createElement(
              "div",
              {
                key: role,
                style: {
                  flex: 1,
                  border: `1px solid ${role === "admin" ? `rgba(${accentRGB},0.55)` : border}`,
                  borderRadius: 2,
                  padding: "10px 8px",
                  textAlign: "center",
                  background:
                    role === "admin" ? `rgba(${accentRGB},0.07)` : bg2,
                  cursor: "pointer",
                },
              },
              React.createElement(
                "div",
                {
                  style: {
                    fontSize: 10,
                    fontWeight: 600,
                    color: role === "admin" ? accent : textMid,
                  },
                },
                label,
              ),
            ),
          ),
        ),
        React.createElement(
          "div",
          {
            style: {
              marginTop: 10,
              background: `linear-gradient(135deg, ${t.accent2} 0%, ${accent} 60%)`,
              borderRadius: 2,
              padding: "9px 0",
              textAlign: "center",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#050402",
            },
          },
          "Create Account →",
        ),
      ),
    );

  if (visual === "brand")
    return React.createElement(
      "div",
      {
        style: {
          ...baseCard,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        },
      },
      React.createElement(
        "div",
        {
          style: {
            fontSize: 9,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: textMid,
          },
        },
        "Store Profile",
      ),
      React.createElement(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 12 } },
        React.createElement(
          "div",
          {
            style: {
              width: 48,
              height: 48,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${t.accent2}, ${accent})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              flexShrink: 0,
            },
          },
          "A",
        ),
        React.createElement(
          "div",
          null,
          React.createElement(
            "div",
            {
              style: {
                fontSize: 14,
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                color: text,
              },
            },
            "Artisan Co.",
          ),
          React.createElement(
            "div",
            { style: { fontSize: 10, color: textMid, marginTop: 2 } },
            "gather.market/artisan-co",
          ),
        ),
      ),
      React.createElement(
        "div",
        {
          style: {
            background: bg2,
            border: `1px solid ${border}`,
            borderRadius: 2,
            padding: "8px 10px",
            fontSize: 11,
            color: textMid,
            lineHeight: 1.6,
          },
        },
        "Handcrafted goods from independent makers. We believe every object should tell a story.",
      ),
      React.createElement(
        "div",
        { style: { display: "flex", gap: 6 } },
        ...[accent, t.accent2, "rgba(255,255,255,0.3)"].map((c, i) =>
          React.createElement("div", {
            key: i,
            style: {
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: c,
              border: i === 0 ? `2px solid ${text}` : "none",
            },
          }),
        ),
      ),
      React.createElement(
        "div",
        {
          style: {
            marginTop: 2,
            background: `linear-gradient(135deg, ${t.accent2} 0%, ${accent} 60%)`,
            borderRadius: 2,
            padding: "9px 0",
            textAlign: "center",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#050402",
          },
        },
        "Save & Publish →",
      ),
    );

  if (visual === "product")
    return React.createElement(
      "div",
      { style: { display: "flex", flexDirection: "column", gap: 8 } },
      ...[
        { name: "Ceramic Mug — Sage", price: "$38", badge: "Live" },
        { name: "Linen Tote Bag", price: "$62", badge: "Live" },
        { name: "Beeswax Candle Set", price: "$44", badge: "Draft" },
      ].map(({ name, price, badge }) =>
        React.createElement(
          "div",
          {
            key: name,
            style: {
              ...baseCard,
              display: "flex",
              alignItems: "center",
              gap: 12,
            },
          },
          React.createElement("div", {
            style: {
              width: 36,
              height: 36,
              borderRadius: 2,
              background: `linear-gradient(135deg, rgba(${accentRGB},0.2), rgba(${accentRGB},0.08))`,
              flexShrink: 0,
            },
          }),
          React.createElement(
            "div",
            { style: { flex: 1 } },
            React.createElement(
              "div",
              { style: { fontSize: 11, fontWeight: 500, color: text } },
              name,
            ),
            React.createElement(
              "div",
              { style: { fontSize: 10, color: accent, marginTop: 2 } },
              price,
            ),
          ),
          React.createElement(
            "div",
            {
              style: {
                fontSize: 8,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: badge === "Live" ? accent : textMid,
                border: `1px solid ${badge === "Live" ? `rgba(${accentRGB},0.4)` : border}`,
                borderRadius: 2,
                padding: "3px 7px",
              },
            },
            badge,
          ),
        ),
      ),
      React.createElement(
        "div",
        {
          style: {
            border: `1px dashed rgba(${accentRGB},0.3)`,
            borderRadius: 2,
            padding: "12px 0",
            textAlign: "center",
            fontSize: 11,
            color: accent,
            cursor: "pointer",
            letterSpacing: "0.08em",
          },
        },
        "+ Add New Product",
      ),
    );

  if (visual === "orders")
    return React.createElement(
      "div",
      {
        style: {
          ...baseCard,
          display: "flex",
          flexDirection: "column",
          gap: 0,
        },
      },
      React.createElement(
        "div",
        {
          style: {
            fontSize: 9,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: textMid,
            marginBottom: 12,
          },
        },
        "Recent Orders",
      ),
      ...[
        {
          id: "#4021",
          item: "Ceramic Mug",
          buyer: "M. Hassan",
          status: "Shipped",
          amount: "$38",
        },
        {
          id: "#4020",
          item: "Linen Tote",
          buyer: "S. Park",
          status: "Processing",
          amount: "$62",
        },
        {
          id: "#4019",
          item: "Candle Set",
          buyer: "J. Moreau",
          status: "Delivered",
          amount: "$44",
        },
      ].map(({ id, item, buyer, status, amount }) =>
        React.createElement(
          "div",
          {
            key: id,
            style: {
              display: "flex",
              alignItems: "center",
              padding: "9px 0",
              borderBottom: `1px solid ${border}`,
              gap: 8,
            },
          },
          React.createElement(
            "div",
            {
              style: {
                fontSize: 9,
                color: textMid,
                width: 36,
                flexShrink: 0,
                fontFamily: "'Share Tech Mono', monospace",
              },
            },
            id,
          ),
          React.createElement(
            "div",
            { style: { flex: 1 } },
            React.createElement(
              "div",
              { style: { fontSize: 10, fontWeight: 500, color: text } },
              item,
            ),
            React.createElement(
              "div",
              { style: { fontSize: 9, color: textMid } },
              buyer,
            ),
          ),
          React.createElement(
            "div",
            {
              style: {
                fontSize: 9,
                color:
                  status === "Delivered"
                    ? accent
                    : status === "Shipped"
                      ? t.accent2
                      : textMid,
                letterSpacing: "0.06em",
                flexShrink: 0,
              },
            },
            status,
          ),
          React.createElement(
            "div",
            {
              style: {
                fontSize: 10,
                fontWeight: 600,
                color: accent,
                width: 34,
                textAlign: "right",
                flexShrink: 0,
              },
            },
            amount,
          ),
        ),
      ),
    );

  if (visual === "analytics")
    return React.createElement(
      "div",
      { style: { ...baseCard } },
      React.createElement(
        "div",
        {
          style: {
            fontSize: 9,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: textMid,
            marginBottom: 12,
          },
        },
        "This Month",
      ),
      React.createElement(
        "div",
        {
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 8,
            marginBottom: 14,
          },
        },
        ...[
          ["Revenue", "$1,284"],
          ["Orders", "31"],
          ["Visitors", "842"],
          ["Conv. Rate", "3.7%"],
        ].map(([label, val]) =>
          React.createElement(
            "div",
            {
              key: label,
              style: {
                background: bg2,
                border: `1px solid ${border}`,
                borderRadius: 2,
                padding: "10px 10px 8px",
              },
            },
            React.createElement(
              "div",
              {
                style: {
                  fontSize: 8,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: textMid,
                },
              },
              label,
            ),
            React.createElement(
              "div",
              {
                style: {
                  fontSize: 16,
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 400,
                  color: accent,
                  marginTop: 4,
                },
              },
              val,
            ),
          ),
        ),
      ),
      React.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "flex-end",
            gap: 4,
            height: 48,
          },
        },
        ...[30, 55, 40, 70, 48, 85, 62, 90, 74, 95, 68, 88].map((h, i) =>
          React.createElement("div", {
            key: i,
            style: {
              flex: 1,
              height: `${h}%`,
              background: `linear-gradient(to top, ${accent}, rgba(${accentRGB},0.3))`,
              borderRadius: "1px 1px 0 0",
              opacity: 0.8,
            },
          }),
        ),
      ),
    );

  return null;
}
