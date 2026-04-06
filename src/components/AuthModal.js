import React, { useState } from "react";

export default function AuthModal({ t, onClose, onAuth }) {
  const [mode, setMode] = useState("signin");
  const [role, setRole] = useState("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("demo@gather.com");
  const [password, setPassword] = useState("password");
  const [showPass, setShowPass] = useState(false);
  const [focused, setFocused] = useState(null);

  const MailIcon = () =>
    React.createElement(
      "svg",
      {
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        style: { color: t.textSoft, flexShrink: 0 },
      },
      React.createElement("path", {
        d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
      }),
      React.createElement("polyline", { points: "22,6 12,13 2,6" }),
    );

  const LockIcon = () =>
    React.createElement(
      "svg",
      {
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        style: { color: t.textSoft, flexShrink: 0 },
      },
      React.createElement("rect", {
        x: 3,
        y: 11,
        width: 18,
        height: 11,
        rx: 2,
        ry: 2,
      }),
      React.createElement("path", { d: "M7 11V7a5 5 0 0110 0v4" }),
    );

  const UserIcon = () =>
    React.createElement(
      "svg",
      {
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        style: { color: t.textSoft, flexShrink: 0 },
      },
      React.createElement("path", {
        d: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2",
      }),
      React.createElement("circle", { cx: 12, cy: 7, r: 4 }),
    );

  const EyeIcon = ({ show }) =>
    show
      ? React.createElement(
          "svg",
          {
            width: 14,
            height: 14,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.8,
            style: { color: t.textSoft, cursor: "pointer", flexShrink: 0 },
          },
          React.createElement("path", {
            d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z",
          }),
          React.createElement("circle", { cx: 12, cy: 12, r: 3 }),
        )
      : React.createElement(
          "svg",
          {
            width: 14,
            height: 14,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.8,
            style: { color: t.textSoft, cursor: "pointer", flexShrink: 0 },
          },
          React.createElement("path", {
            d: "M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24",
          }),
          React.createElement("line", { x1: 1, y1: 1, x2: 23, y2: 23 }),
        );

  const GoogleIcon = () =>
    React.createElement(
      "svg",
      { width: 15, height: 15, viewBox: "0 0 24 24" },
      React.createElement("path", {
        fill: "#4285F4",
        d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
      }),
      React.createElement("path", {
        fill: "#34A853",
        d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
      }),
      React.createElement("path", {
        fill: "#FBBC05",
        d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z",
      }),
      React.createElement("path", {
        fill: "#EA4335",
        d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
      }),
    );

  const AppleIcon = () =>
    React.createElement(
      "svg",
      {
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "currentColor",
        style: { color: t.text },
      },
      React.createElement("path", {
        d: "M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z",
      }),
    );

  const GithubIcon = () =>
    React.createElement(
      "svg",
      {
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "currentColor",
        style: { color: t.text },
      },
      React.createElement("path", {
        d: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z",
      }),
    );

  const inputWrap = (name) => ({
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: t.bg2,
    border: `1px solid ${focused === name ? `rgba(${t.accentRGB},0.5)` : t.border}`,
    borderRadius: 6,
    padding: "0 12px",
    height: 44,
    transition: "border-color 0.2s",
    boxShadow: focused === name ? `0 0 0 3px rgba(${t.accentRGB},0.1)` : "none",
  });

  const inputStyle = {
    flex: 1,
    border: "none",
    outline: "none",
    background: "none",
    color: t.text,
    fontSize: 13,
    fontFamily: "'Jost', sans-serif",
  };

  const socialBtn = (icon, label) =>
    React.createElement(
      "button",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          width: "100%",
          height: 40,
          background: "none",
          border: `1px solid ${t.border}`,
          borderRadius: 6,
          color: t.text,
          fontSize: 12,
          fontFamily: "'Jost', sans-serif",
          cursor: "pointer",
          transition: "background 0.2s, border-color 0.2s",
        },
        onMouseEnter: (e) => {
          e.currentTarget.style.background = `rgba(${t.accentRGB},0.06)`;
          e.currentTarget.style.borderColor = `rgba(${t.accentRGB},0.3)`;
        },
        onMouseLeave: (e) => {
          e.currentTarget.style.background = "none";
          e.currentTarget.style.borderColor = t.border;
        },
      },
      icon,
      label,
    );

  return React.createElement(
    "div",
    {
      style: {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.72)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: "blur(12px)",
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
          borderRadius: 12,
          padding: "32px 32px 28px",
          width: "100%",
          maxWidth: 400,
          boxShadow: `0 32px 80px ${t.glow}`,
          fontFamily: "'Jost', sans-serif",
          maxHeight: "90vh",
          overflowY: "auto",
        },
      },

      // Header
      React.createElement(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 24,
          },
        },
        React.createElement(
          "div",
          null,
          React.createElement(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                borderLeft: `2px solid ${t.accent}`,
                paddingLeft: 8,
                marginBottom: 6,
              },
            },
            React.createElement(
              "span",
              {
                style: {
                  fontSize: 17,
                  fontWeight: 600,
                  color: t.text,
                  letterSpacing: "-0.3px",
                },
              },
              "Gather",
            ),
          ),
          React.createElement(
            "h2",
            {
              style: {
                fontSize: 22,
                fontWeight: 600,
                color: t.text,
                letterSpacing: "-0.4px",
                lineHeight: 1.2,
              },
            },
            mode === "signin" ? "Welcome back" : "Create account",
          ),
          React.createElement(
            "p",
            { style: { fontSize: 12, color: t.textSoft, marginTop: 4 } },
            mode === "signin"
              ? "Sign in to continue to Gather"
              : "Join thousands of shoppers on Gather",
          ),
        ),
        React.createElement(
          "button",
          {
            onClick: onClose,
            style: {
              background: "none",
              border: `1px solid ${t.border}`,
              borderRadius: 6,
              width: 28,
              height: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: t.textSoft,
              fontSize: 16,
              lineHeight: 1,
              padding: 4,
              flexShrink: 0,
            },
          },
          "×",
        ),
      ),

      // Tabs
      React.createElement(
        "div",
        {
          style: {
            display: "flex",
            background: t.bg2,
            borderRadius: 8,
            padding: 3,
            marginBottom: 22,
          },
        },
        ["signin", "register"].map((m) =>
          React.createElement(
            "button",
            {
              key: m,
              onClick: () => setMode(m),
              style: {
                flex: 1,
                background: mode === m ? t.surface : "transparent",
                color: mode === m ? t.accent : t.textSoft,
                border: mode === m ? `1px solid ${t.border}` : "none",
                borderRadius: 6,
                padding: "7px 0",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
                fontSize: 11,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.18s",
              },
            },
            m === "signin" ? "Sign In" : "Register",
          ),
        ),
      ),

      // Fields
      React.createElement(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: 10 } },

        mode === "register" &&
          React.createElement(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: t.bg2,
                border: `1px solid ${focused === "name" ? `rgba(${t.accentRGB},0.5)` : t.border}`,
                borderRadius: 6,
                padding: "0 12px",
                height: 44,
                transition: "border-color 0.2s",
                boxShadow:
                  focused === "name"
                    ? `0 0 0 3px rgba(${t.accentRGB},0.1)`
                    : "none",
              },
            },
            React.createElement(UserIcon),
            React.createElement("input", {
              value: name,
              onChange: (e) => setName(e.target.value),
              placeholder: "Your name",
              style: inputStyle,
              onFocus: () => setFocused("name"),
              onBlur: () => setFocused(null),
            }),
          ),

        React.createElement(
          "div",
          { style: inputWrap("email") },
          React.createElement(MailIcon),
          React.createElement("input", {
            value: email,
            onChange: (e) => setEmail(e.target.value),
            type: "email",
            placeholder: "Email address",
            style: inputStyle,
            onFocus: () => setFocused("email"),
            onBlur: () => setFocused(null),
          }),
        ),

        React.createElement(
          "div",
          { style: inputWrap("password") },
          React.createElement(LockIcon),
          React.createElement("input", {
            value: password,
            onChange: (e) => setPassword(e.target.value),
            type: showPass ? "text" : "password",
            placeholder: "Password",
            style: inputStyle,
            onFocus: () => setFocused("password"),
            onBlur: () => setFocused(null),
          }),
          React.createElement(
            "div",
            { onClick: () => setShowPass((s) => !s) },
            React.createElement(EyeIcon, { show: showPass }),
          ),
        ),

        // Role picker
        mode === "register" &&
          React.createElement(
            "div",
            null,
            React.createElement(
              "p",
              {
                style: {
                  fontSize: 10,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: t.textSoft,
                  marginBottom: 8,
                  marginTop: 2,
                },
              },
              "I want to",
            ),
            React.createElement(
              "div",
              {
                style: {
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                },
              },
              [
                ["user", "Shop Products", "Browse & buy"],
                ["admin", "Sell Products", "Manage a store"],
              ].map(([r, title, desc]) =>
                React.createElement(
                  "div",
                  {
                    key: r,
                    onClick: () => setRole(r),
                    style: {
                      border: `1px solid ${role === r ? `rgba(${t.accentRGB},0.5)` : t.border}`,
                      borderRadius: 8,
                      padding: "14px 12px",
                      cursor: "pointer",
                      background:
                        role === r ? `rgba(${t.accentRGB},0.06)` : t.bg2,
                      transition: "all 0.18s",
                    },
                  },
                  React.createElement(
                    "div",
                    {
                      style: {
                        fontWeight: 600,
                        fontSize: 13,
                        color: t.text,
                        marginBottom: 3,
                      },
                    },
                    title,
                  ),
                  React.createElement(
                    "div",
                    { style: { fontSize: 11, color: t.textSoft } },
                    desc,
                  ),
                ),
              ),
            ),
          ),

        // Submit
        React.createElement(
          "button",
          {
            onClick: () => {
              onAuth({ role, name: name || "Shopper" });
              onClose();
            },
            style: {
              background: `linear-gradient(135deg, ${t.accent2} 0%, ${t.accent} 60%)`,
              color: "#050402",
              border: "none",
              borderRadius: 8,
              padding: "13px 0",
              fontFamily: "'Jost', sans-serif",
              fontWeight: 600,
              fontSize: 11,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              cursor: "pointer",
              marginTop: 4,
              transition: "opacity 0.18s",
              width: "100%",
            },
            onMouseEnter: (e) => (e.currentTarget.style.opacity = "0.88"),
            onMouseLeave: (e) => (e.currentTarget.style.opacity = "1"),
          },
          mode === "signin" ? "Enter" : "Create Account",
        ),

        // Divider
        React.createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 10,
              margin: "4px 0",
            },
          },
          React.createElement("div", {
            style: { flex: 1, height: 1, background: t.border },
          }),
          React.createElement(
            "span",
            {
              style: {
                fontSize: 11,
                color: t.textSoft,
                letterSpacing: "0.06em",
              },
            },
            "or continue with",
          ),
          React.createElement("div", {
            style: { flex: 1, height: 1, background: t.border },
          }),
        ),

        // Social buttons
        React.createElement(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 8 } },
          socialBtn(React.createElement(GoogleIcon), "Continue with Google"),
          socialBtn(React.createElement(AppleIcon), "Continue with Apple"),
          socialBtn(React.createElement(GithubIcon), "Continue with GitHub"),
        ),

        // Footer
        React.createElement(
          "p",
          {
            style: {
              textAlign: "center",
              fontSize: 12,
              color: t.textSoft,
              marginTop: 4,
            },
          },
          mode === "signin"
            ? "Don't have an account? "
            : "Already have an account? ",
          React.createElement(
            "span",
            {
              onClick: () => setMode(mode === "signin" ? "register" : "signin"),
              style: { color: t.accent, cursor: "pointer", fontWeight: 500 },
            },
            mode === "signin" ? "Sign Up" : "Sign In",
          ),
        ),

        mode === "signin" &&
          React.createElement(
            "p",
            {
              style: {
                textAlign: "center",
                fontSize: 11,
                color: t.textSoft,
                letterSpacing: "0.04em",
                marginTop: 0,
              },
            },
            "Demo: use any email / password",
          ),
      ),
    ),
  );
}
