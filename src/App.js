import React, { useState, useEffect } from "react";


import "./style.css";

import { THEMES } from "./constants/themes";
import { loadFonts } from "./utils/helpers";

import Navbar from "./components/Navbar";
import AuthModal from "./components/AuthModal";

import GuestHome from "./pages/GuestHome";
import UserHome from "./pages/UserHome";
import AdminHome from "./pages/AdminHome";

function App() {
  const [role, setRole] = useState("guest");
  const [darkMode, setDarkMode] = useState(false); // light default
  const [page, setPage] = useState("Home");
  const [cart, setCart] = useState([]);
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadFonts();
  }, []);

  const t =
    THEMES[role === "admin" ? "admin" : role === "user" ? "user" : "guest"][
      darkMode ? "dark" : "light"
    ];

  useEffect(() => {
    document.body.style.background = t.bg;
    document.body.style.color = t.text;
    document.body.style.transition = "background 0.5s, color 0.5s";
  }, [t]);

  const addToCart = (product) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === product.id);
      if (ex)
        return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleAuth = ({ role: newRole, name }) => {
    setRole(newRole);
    setUser({ name, role: newRole });
    setPage("Home");
  };

  const handleSignOut = () => {
    setRole("guest");
    setUser(null);
    setPage("Home");
  };

  const renderPage = () => {
    const props = { t, role, searchQuery, setPage };
    if (page === "SignIn") {
      setShowAuth(true);
      setPage("Home");
      return null;
    }
    switch (page) {
      case "Home":
        if (role === "guest")
          return React.createElement(GuestHome, { ...props, darkMode, onAddToCart: addToCart });
        if (role === "user")
          return React.createElement(UserHome, { ...props, user, onAddToCart: addToCart });
        return React.createElement(AdminHome, { ...props });
      default:
        return React.createElement(GuestHome, { ...props, darkMode, onAddToCart: addToCart });
    }
  };

  return React.createElement(
    "div",
    {
      className: "g-app-root",
      style: { background: t.bg, color: t.text },
    },
    React.createElement(Navbar, {
      role, page, setPage, darkMode,
      toggleDark: () => setDarkMode((d) => !d),
      cart, t,
      onSignIn: () => setShowAuth(true),
      onSignOut: handleSignOut,
      searchQuery, setSearchQuery,
    }),
    React.createElement("div", { className: "g-page-wrapper" }, renderPage()),
    showAuth &&
      React.createElement(AuthModal, {
        t,
        onClose: () => setShowAuth(false),
        onAuth: handleAuth,
      }),
  );
}

export default App;
