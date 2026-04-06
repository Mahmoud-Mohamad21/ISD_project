import React, { useState } from "react";
import { DEMO_STEPS } from "../constants/demo";
import DemoVisual from "./DemoVisual";

export default function WatchDemoModal({ t, onClose }) {
  const [step, setStep] = useState(0);
  const [animating, setAnimating] = useState(false);
  const current = DEMO_STEPS[step];

  const goTo = (next) => {
    if (animating || next < 0 || next >= DEMO_STEPS.length) return;
    setAnimating(true);
    setTimeout(() => {
      setStep(next);
      setAnimating(false);
    }, 260);
  };

  return React.createElement(
    "div",
    {
      style: {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.80)",
        zIndex: 3000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: "blur(18px)",
        padding: "20px",
      },
      onClick: onClose,
    },
    React.createElement(
      "div",
      {
        onClick: (e) => e.stopPropagation(),
        style: {
          background: t.surface,
          border: `1px solid ${t.border}`,
          borderRadius: 6,
          width: "100%",
          maxWidth: 780,
          maxHeight: "90vh",
          overflow: "hidden",
          boxShadow: `0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(${t.accentRGB},0.08)`,
          fontFamily: "'Jost', sans-serif",
          display: "flex",
          flexDirection: "column",
        },
      },

      // Header
      React.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 28px 18px",
            borderBottom: `1px solid ${t.border}`,
            flexShrink: 0,
          },
        },
        React.createElement(
          "div",
          { style: { display: "flex", alignItems: "center", gap: 12 } },
          React.createElement("div", {
            style: {
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: t.accent,
            },
          }),
          React.createElement(
            "span",
            {
              style: {
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: t.accent,
              },
            },
            "Build Your Store — No Code Required",
          ),
        ),
        React.createElement(
          "button",
          {
            onClick: onClose,
            style: {
              background: "none",
              border: "none",
              cursor: "pointer",
              color: t.textSoft,
              fontSize: 20,
              lineHeight: 1,
              padding: 4,
            },
          },
          "×",
        ),
      ),

      // Body
      React.createElement(
        "div",
        {
          style: { display: "flex", flex: 1, overflow: "hidden", minHeight: 0 },
        },

        // Left: step list
        React.createElement(
          "div",
          {
            style: {
              width: 200,
              flexShrink: 0,
              borderRight: `1px solid ${t.border}`,
              padding: "20px 0",
              overflowY: "auto",
            },
          },
          DEMO_STEPS.map((s, i) =>
            React.createElement(
              "div",
              {
                key: i,
                onClick: () => goTo(i),
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "11px 22px",
                  cursor: "pointer",
                  background: i === step ? `rgba(${t.accentRGB},0.07)` : "none",
                  borderLeft: `2px solid ${i === step ? t.accent : "transparent"}`,
                  transition: "all 0.18s",
                },
              },
              React.createElement(
                "div",
                {
                  style: {
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background:
                      i === step
                        ? `linear-gradient(135deg, ${t.accent2}, ${t.accent})`
                        : `rgba(${t.accentRGB},0.08)`,
                    border: `1px solid ${i === step ? "transparent" : t.border}`,
                    fontSize: 9,
                    fontWeight: 700,
                    color: i === step ? "#050402" : t.textMid,
                    fontFamily: "'Share Tech Mono', monospace",
                  },
                },
                `0${i + 1}`,
              ),
              React.createElement(
                "span",
                {
                  style: {
                    fontSize: 10,
                    fontWeight: i === step ? 600 : 400,
                    color: i === step ? t.text : t.textMid,
                    letterSpacing: "0.04em",
                    lineHeight: 1.3,
                  },
                },
                s.title,
              ),
            ),
          ),
        ),

        // Right: content
        React.createElement(
          "div",
          {
            style: {
              flex: 1,
              overflowY: "auto",
              padding: "28px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            },
          },
          React.createElement(
            "div",
            {
              style: {
                opacity: animating ? 0 : 1,
                transform: animating ? "translateY(8px)" : "none",
                transition: "opacity 0.25s, transform 0.25s",
              },
            },
            // Tag
            React.createElement(
              "div",
              {
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: `rgba(${t.accentRGB},0.08)`,
                  border: `1px solid rgba(${t.accentRGB},0.22)`,
                  borderRadius: 2,
                  padding: "4px 12px",
                  fontSize: 9,
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: t.accent,
                  marginBottom: 14,
                },
              },
              React.createElement(
                "span",
                { style: { fontSize: 13 } },
                current.icon,
              ),
              current.tag,
            ),

            // Title
            React.createElement(
              "h2",
              {
                style: {
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                  fontWeight: 300,
                  color: t.text,
                  lineHeight: 1.15,
                  marginBottom: 12,
                },
              },
              current.title,
            ),

            // Body
            React.createElement(
              "p",
              {
                style: {
                  fontSize: 13,
                  color: t.textMid,
                  lineHeight: 1.85,
                  maxWidth: 380,
                  marginBottom: 24,
                  fontWeight: 300,
                },
              },
              current.body,
            ),

            // Visual mockup
            React.createElement(
              "div",
              {
                style: {
                  background: t.bg2,
                  border: `1px solid ${t.border}`,
                  borderRadius: 4,
                  padding: "20px",
                  marginBottom: 4,
                },
              },
              React.createElement(
                "div",
                {
                  style: {
                    fontSize: 8,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: t.textSoft,
                    marginBottom: 14,
                    fontFamily: "'Share Tech Mono', monospace",
                  },
                },
                `> PREVIEW — ${current.tag.toUpperCase()}`,
              ),
              React.createElement(DemoVisual, { visual: current.visual, t }),
            ),
          ),

          // Nav buttons
          React.createElement(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: "auto",
                paddingTop: 8,
              },
            },
            React.createElement(
              "button",
              {
                onClick: () => goTo(step - 1),
                disabled: step === 0,
                style: {
                  background: "none",
                  border: `1px solid ${step === 0 ? "transparent" : t.border}`,
                  borderRadius: 2,
                  padding: "9px 20px",
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 10,
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: step === 0 ? t.textSoft : t.textMid,
                  cursor: step === 0 ? "default" : "pointer",
                  transition: "all 0.18s",
                },
              },
              "← Previous",
            ),

            // Step dots
            React.createElement(
              "div",
              { style: { display: "flex", gap: 6, alignItems: "center" } },
              DEMO_STEPS.map((_, i) =>
                React.createElement("div", {
                  key: i,
                  onClick: () => goTo(i),
                  style: {
                    width: i === step ? 18 : 6,
                    height: 6,
                    borderRadius: 3,
                    background:
                      i === step
                        ? `linear-gradient(90deg, ${t.accent2}, ${t.accent})`
                        : `rgba(${t.accentRGB},0.22)`,
                    transition: "all 0.28s cubic-bezier(0.4,0,0.2,1)",
                    cursor: "pointer",
                  },
                }),
              ),
            ),

            step < DEMO_STEPS.length - 1
              ? React.createElement(
                  "button",
                  {
                    onClick: () => goTo(step + 1),
                    style: {
                      background: `linear-gradient(135deg, ${t.accent2} 0%, ${t.accent} 60%)`,
                      border: "none",
                      borderRadius: 2,
                      padding: "9px 22px",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#050402",
                      cursor: "pointer",
                      transition: "opacity 0.18s",
                    },
                    onMouseEnter: (e) =>
                      (e.currentTarget.style.opacity = "0.85"),
                    onMouseLeave: (e) => (e.currentTarget.style.opacity = "1"),
                  },
                  "Next Step →",
                )
              : React.createElement(
                  "button",
                  {
                    onClick: onClose,
                    style: {
                      background: `linear-gradient(135deg, ${t.accent2} 0%, ${t.accent} 60%)`,
                      border: "none",
                      borderRadius: 2,
                      padding: "9px 22px",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#050402",
                      cursor: "pointer",
                      transition: "opacity 0.18s",
                      boxShadow: `0 6px 24px rgba(${t.accentRGB},0.3)`,
                    },
                    onMouseEnter: (e) =>
                      (e.currentTarget.style.opacity = "0.85"),
                    onMouseLeave: (e) => (e.currentTarget.style.opacity = "1"),
                  },
                  "Get Started ✦",
                ),
          ),
        ),
      ),
    ),
  );
}
