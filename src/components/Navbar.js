import React, { useState, useEffect, useRef } from "react";
import { ROLE_CONFIG } from "../constants/themes";

export default function Navbar({
  role,
  page,
  setPage,
  darkMode,
  toggleDark,
  cart,
  t,
  onSignIn,
  onSignOut,
  searchQuery,
  setSearchQuery,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRound, setIsRound] = useState(true);
  const timerRef = useRef(null);

  const links = (ROLE_CONFIG[role] ?? ROLE_CONFIG.guest).links;
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (isOpen) {
      setIsRound(false);
    } else {
      timerRef.current = setTimeout(() => setIsRound(true), 300);
    }
    return () => clearTimeout(timerRef.current);
  }, [isOpen]);

  const pill = {
    position: "fixed",
    top: 20,
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 1000,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "9px 20px",
    background: t.nav,
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: `1px solid ${t.border}`,
    borderRadius: isRound ? 9999 : 14,
    transition: "background 0.3s, border-radius 0.3s",
    width: "calc(100% - 48px)",
    maxWidth: 760,
    boxSizing: "border-box",
    fontFamily: "'Jost', sans-serif",
  };

  const iconBtn = (onClick, title, children, active) =>
    React.createElement(
      "button",
      {
        onClick,
        title,
        style: {
          background: active ? `rgba(${t.accentRGB},0.10)` : "none",
          border: `1px solid ${active ? `rgba(${t.accentRGB},0.35)` : "transparent"}`,
          borderRadius: 8,
          width: 30,
          height: 30,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: active ? t.accent : t.textMid,
          flexShrink: 0,
          transition: "background 0.2s, border-color 0.2s",
        },
      },
      children,
    );

  const vr = React.createElement("div", {
    className: "g-vr",
    style: {
      width: 1,
      height: 18,
      background: `linear-gradient(to bottom, transparent, ${t.border}, transparent)`,
      flexShrink: 0,
    },
  });

  const SearchIcon = () =>
    React.createElement(
      "svg",
      {
        width: 11,
        height: 11,
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: `rgba(${t.accentRGB},0.6)`,
        strokeWidth: 1.7,
      },
      React.createElement("circle", { cx: 7, cy: 7, r: 4.5 }),
      React.createElement("line", { x1: 10.5, y1: 10.5, x2: 14, y2: 14 }),
    );

  const CartIcon = () =>
    React.createElement(
      "svg",
      {
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.5,
        width: 14,
        height: 14,
      },
      React.createElement("path", {
        d: "M1.5 1.5h2l2.2 8.5h6.8l1.5-5.5H4.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      React.createElement("circle", {
        cx: 7.5,
        cy: 13.5,
        r: 0.9,
        fill: "currentColor",
        stroke: "none",
      }),
      React.createElement("circle", {
        cx: 11.5,
        cy: 13.5,
        r: 0.9,
        fill: "currentColor",
        stroke: "none",
      }),
    );

  const UserIcon = () =>
    React.createElement(
      "svg",
      {
        viewBox: "0 0 14 14",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.3,
        width: 12,
        height: 12,
      },
      React.createElement("circle", { cx: 7, cy: 5, r: 2.5 }),
      React.createElement("path", {
        d: "M2.5 12.5c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5",
        strokeLinecap: "round",
      }),
    );

  const ThemeIcon = () =>
    darkMode
      ? React.createElement(
          "svg",
          {
            viewBox: "0 0 16 16",
            fill: "none",
            stroke: `rgba(${t.accentRGB},0.75)`,
            strokeWidth: 1.4,
            width: 13,
            height: 13,
          },
          React.createElement("path", {
            d: "M13.5 8.5a6 6 0 01-8-8A6.5 6.5 0 1013.5 8.5z",
            fill: `rgba(${t.accentRGB},0.15)`,
          }),
        )
      : React.createElement(
          "svg",
          {
            viewBox: "0 0 16 16",
            fill: "none",
            stroke: `rgba(${t.accentRGB},0.75)`,
            strokeWidth: 1.4,
            width: 13,
            height: 13,
          },
          React.createElement("circle", {
            cx: 8,
            cy: 8,
            r: 3,
            fill: `rgba(${t.accentRGB},0.2)`,
          }),
          React.createElement(
            "g",
            { strokeLinecap: "round" },
            ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
              const r = (Math.PI * a) / 180;
              return React.createElement("line", {
                key: a,
                x1: 8 + 4.5 * Math.cos(r),
                y1: 8 + 4.5 * Math.sin(r),
                x2: 8 + 6 * Math.cos(r),
                y2: 8 + 6 * Math.sin(r),
              });
            }),
          ),
        );

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      "header",
      { style: pill },

      // Top row
      React.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            width: "100%",
            gap: 8,
          },
        },

        // Logo
        React.createElement(
          "div",
          {
            onClick: () => {
              setPage("Home");
              setIsOpen(false);
            },
            style: {
              display: "flex",
              alignItems: "center",
              borderLeft: `2px solid ${t.accent}`,
              paddingLeft: 8,
              marginRight: 4,
              cursor: "pointer",
              flexShrink: 0,
            },
          },
          React.createElement(
            "span",
            {
              style: {
                fontSize: 15,
                fontWeight: 600,
                color: t.text,
                letterSpacing: "-0.3px",
                fontFamily: "'Jost', sans-serif",
              },
            },
            "Gather",
          ),
        ),

        // Desktop nav links
        React.createElement(
          "nav",
          {
            className: "g-desktop-nav",
            style: {
              display: "flex",
              alignItems: "center",
              gap: 0,
              flex: 1,
              overflow: "hidden",
            },
          },
          links.map((lk) =>
            React.createElement(
              "button",
              {
                key: lk,
                onClick: () => setPage(lk),
                style: {
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "0 8px",
                  fontSize: 13,
                  fontFamily: "'Jost', sans-serif",
                  display: "flex",
                  alignItems: "center",
                },
              },
              React.createElement(
                "div",
                {
                  style: {
                    overflow: "hidden",
                    height: 18,
                    display: "flex",
                    alignItems: "flex-start",
                  },
                },
                React.createElement(
                  "div",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      transition: "transform 0.32s ease-out",
                    },
                    onMouseEnter: (e) => {
                      e.currentTarget.style.transform = "translateY(-50%)";
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                    },
                  },
                  React.createElement(
                    "span",
                    {
                      style: {
                        color: page === lk ? t.accent : t.textMid,
                        whiteSpace: "nowrap",
                        display: "block",
                        height: 18,
                        lineHeight: "18px",
                      },
                    },
                    lk,
                  ),
                  React.createElement(
                    "span",
                    {
                      style: {
                        color: t.accent,
                        whiteSpace: "nowrap",
                        display: "block",
                        height: 18,
                        lineHeight: "18px",
                      },
                    },
                    lk,
                  ),
                ),
              ),
            ),
          ),
        ),

        // Right controls
        React.createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 6,
              flexShrink: 0,
              marginLeft: "auto",
            },
          },

          // Desktop search
          React.createElement(
            "div",
            {
              className: "g-desktop-search",
              style: {
                display: "flex",
                alignItems: "center",
                gap: 5,
                background: `rgba(${t.accentRGB},0.05)`,
                border: `1px solid ${t.border}`,
                borderRadius: 9999,
                padding: "4px 10px",
                height: 28,
              },
            },
            React.createElement(SearchIcon),
            React.createElement("input", {
              value: searchQuery,
              onChange: (e) => setSearchQuery(e.target.value),
              placeholder: "Search",
              style: {
                background: "none",
                border: "none",
                outline: "none",
                color: t.text,
                fontSize: 12,
                width: 80,
                fontFamily: "'Jost', sans-serif",
              },
            }),
          ),

          vr,

          // Theme toggle
          iconBtn(
            toggleDark,
            darkMode ? "Light mode" : "Dark mode",
            React.createElement(ThemeIcon),
          ),

          // Cart
          React.createElement(
            "div",
            { style: { position: "relative" } },
            iconBtn(
              () => setPage("Cart"),
              "Cart",
              React.createElement(CartIcon),
              page === "Cart",
            ),
            cartCount > 0 &&
              React.createElement(
                "span",
                {
                  style: {
                    position: "absolute",
                    top: -4,
                    right: -4,
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${t.accent2}, ${t.accent})`,
                    color: darkMode ? "#050402" : "#fff",
                    fontSize: 8,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `0 0 0 1.5px ${t.bg}`,
                    fontFamily: "'Jost', sans-serif",
                  },
                },
                cartCount > 99 ? "99+" : cartCount,
              ),
          ),

          vr,

          // Auth button (desktop)
          React.createElement(
            "div",
            { className: "g-auth-desktop" },
            role === "guest"
              ? React.createElement(
                  "button",
                  {
                    onClick: onSignIn,
                    style: {
                      padding: "5px 14px",
                      fontSize: 12,
                      fontWeight: 600,
                      background: `linear-gradient(135deg, ${t.accent2}, ${t.accent})`,
                      color: darkMode ? "#050402" : "#fff",
                      border: "none",
                      borderRadius: 9999,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      fontFamily: "'Jost', sans-serif",
                    },
                  },
                  "Sign In",
                )
              : React.createElement(
                  "button",
                  {
                    onClick: onSignOut,
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      padding: "5px 12px",
                      fontSize: 12,
                      background: "none",
                      border: `1px solid ${t.border}`,
                      borderRadius: 9999,
                      color: t.textMid,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      fontFamily: "'Jost', sans-serif",
                      transition: "color 0.2s",
                    },
                    onMouseEnter: (e) => {
                      e.currentTarget.style.color = t.accent;
                      e.currentTarget.style.borderColor = `rgba(${t.accentRGB},0.4)`;
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.color = t.textMid;
                      e.currentTarget.style.borderColor = t.border;
                    },
                  },
                  React.createElement(UserIcon),
                  React.createElement(
                    "span",
                    null,
                    role === "admin" ? "Admin" : "Profile",
                  ),
                ),
          ),

          // Hamburger (mobile)
          React.createElement(
            "button",
            {
              onClick: () => setIsOpen((o) => !o),
              style: {
                background: "none",
                border: `1px solid ${t.border}`,
                borderRadius: 8,
                width: 30,
                height: 30,
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: t.textMid,
                flexShrink: 0,
              },
              className: "g-hamburger-btn",
            },
            isOpen
              ? React.createElement(
                  "svg",
                  {
                    width: 14,
                    height: 14,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 2,
                  },
                  React.createElement("path", { d: "M6 18L18 6M6 6l12 12" }),
                )
              : React.createElement(
                  "svg",
                  {
                    width: 14,
                    height: 14,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 2,
                  },
                  React.createElement("path", { d: "M4 6h16M4 12h16M4 18h16" }),
                ),
          ),
        ),
      ),

      // Mobile expanded panel
      React.createElement(
        "div",
        {
          style: {
            width: "100%",
            overflow: "hidden",
            maxHeight: isOpen ? 500 : 0,
            opacity: isOpen ? 1 : 0,
            transition: "max-height 0.32s ease, opacity 0.28s ease",
            paddingTop: isOpen ? 12 : 0,
          },
        },
        React.createElement(
          "nav",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: 2,
              marginBottom: 10,
            },
          },
          links.map((lk) =>
            React.createElement(
              "button",
              {
                key: lk,
                onClick: () => {
                  setPage(lk);
                  setIsOpen(false);
                },
                style: {
                  background: "none",
                  border: "none",
                  borderBottom: `1px solid ${t.border}`,
                  padding: "10px 4px",
                  textAlign: "left",
                  color: page === lk ? t.accent : t.textMid,
                  fontSize: 14,
                  cursor: "pointer",
                  fontFamily: "'Jost', sans-serif",
                },
              },
              lk,
            ),
          ),
        ),
        React.createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 8,
              paddingBottom: 4,
            },
          },
          React.createElement(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: `rgba(${t.accentRGB},0.05)`,
                border: `1px solid ${t.border}`,
                borderRadius: 9999,
                padding: "6px 12px",
                flex: 1,
              },
            },
            React.createElement(SearchIcon),
            React.createElement("input", {
              value: searchQuery,
              onChange: (e) => setSearchQuery(e.target.value),
              placeholder: "Search",
              style: {
                background: "none",
                border: "none",
                outline: "none",
                color: t.text,
                fontSize: 13,
                width: "100%",
                fontFamily: "'Jost', sans-serif",
              },
            }),
          ),
          role === "guest"
            ? React.createElement(
                "button",
                {
                  onClick: () => {
                    onSignIn();
                    setIsOpen(false);
                  },
                  style: {
                    padding: "7px 16px",
                    fontSize: 13,
                    fontWeight: 600,
                    background: `linear-gradient(135deg, ${t.accent2}, ${t.accent})`,
                    color: darkMode ? "#050402" : "#fff",
                    border: "none",
                    borderRadius: 9999,
                    cursor: "pointer",
                    fontFamily: "'Jost', sans-serif",
                  },
                },
                "Enter",
              )
            : React.createElement(
                "button",
                {
                  onClick: () => {
                    onSignOut();
                    setIsOpen(false);
                  },
                  style: {
                    padding: "7px 14px",
                    fontSize: 13,
                    background: "none",
                    border: `1px solid ${t.border}`,
                    borderRadius: 9999,
                    color: t.textMid,
                    cursor: "pointer",
                    fontFamily: "'Jost', sans-serif",
                  },
                },
                role === "admin" ? "Admin" : "Profile",
              ),
        ),
      ),
    ),
  );
}
