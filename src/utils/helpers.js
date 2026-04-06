// ─────────────────────────────────────────────
// FONT LOADER
// ─────────────────────────────────────────────
export function loadFonts() {
  if (document.getElementById("gather-google-fonts")) return;
  const link = document.createElement("link");
  link.id = "gather-google-fonts";
  link.rel = "stylesheet";
  link.href =
    "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,600&family=Jost:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&family=Outfit:wght@300;400;500;600;700;800&family=Share+Tech+Mono&display=swap";
  document.head.appendChild(link);
}

// ─────────────────────────────────────────────
// CANVAS POLYFILL
// ─────────────────────────────────────────────
export function polyfillRoundRect() {
  if (
    typeof CanvasRenderingContext2D !== "undefined" &&
    !CanvasRenderingContext2D.prototype.roundRect
  ) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      this.beginPath();
      this.moveTo(x + r, y);
      this.lineTo(x + w - r, y);
      this.quadraticCurveTo(x + w, y, x + w, y + r);
      this.lineTo(x + w, y + h - r);
      this.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      this.lineTo(x + r, y + h);
      this.quadraticCurveTo(x, y + h, x, y + h - r);
      this.lineTo(x, y + r);
      this.quadraticCurveTo(x, y, x + r, y);
      this.closePath();
    };
  }
}

// ─────────────────────────────────────────────
// WEBSITE TEXTURE GENERATOR (for UserThreeScene)
// ─────────────────────────────────────────────
export function makeWebsiteTexture(THREE, config) {
  const W = 720,
    H = 520;
  const cvs = document.createElement("canvas");
  cvs.width = W;
  cvs.height = H;
  const ctx = cvs.getContext("2d");

  ctx.fillStyle = config.bg;
  ctx.fillRect(0, 0, W, H);

  // Title bar
  ctx.fillStyle = config.bar;
  ctx.fillRect(0, 0, W, 42);
  [
    ["#ff5f57", 20],
    ["#ffbd2e", 44],
    ["#28ca41", 68],
  ].forEach(([c, x]) => {
    ctx.beginPath();
    ctx.arc(x, 21, 7, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });
  ctx.fillStyle = config.urlBg;
  ctx.roundRect(100, 9, W - 200, 24, 5);
  ctx.fill();
  ctx.fillStyle = config.urlText;
  ctx.font = "12px monospace";
  ctx.fillText(config.url, 112, 26);

  // Hero image area
  const heroH = 130;
  const heroGrad = ctx.createLinearGradient(0, 42, W, 42 + heroH);
  heroGrad.addColorStop(0, config.heroImgA);
  heroGrad.addColorStop(0.5, config.heroImgB);
  heroGrad.addColorStop(1, config.heroImgC);
  ctx.fillStyle = heroGrad;
  ctx.fillRect(0, 42, W, heroH);

  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(80 + i * 110, 80 + Math.sin(i) * 20, 28 + i * 4, 0, Math.PI * 2);
    ctx.fillStyle = config.accent;
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.fillRect(0, 42, W, heroH);
  ctx.fillStyle = config.heroText;
  ctx.font = "bold 26px sans-serif";
  ctx.fillText(config.title, 24, 95);
  ctx.fillStyle = config.heroSub;
  ctx.font = "14px sans-serif";
  ctx.fillText(config.subtitle, 24, 118);

  ctx.fillStyle = config.accent;
  ctx.roundRect(24, 130, 120, 30, 6);
  ctx.fill();
  ctx.fillStyle = config.btnText;
  ctx.font = "bold 12px sans-serif";
  ctx.fillText(config.btnLabel, 40, 150);

  // Avatar row
  const avatarY = 186;
  ctx.fillStyle = config.bar;
  ctx.fillRect(0, 172, W, 48);
  const avatars = config.avatars || ["AK", "BL", "CM", "DX"];
  avatars.forEach((initials, i) => {
    const ax = 20 + i * 38;
    ctx.beginPath();
    ctx.arc(ax, avatarY, 14, 0, Math.PI * 2);
    ctx.fillStyle = config.avatarColors?.[i] || config.accent;
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "bold 9px sans-serif";
    ctx.fillText(initials, ax - 8, avatarY + 4);
  });
  ctx.beginPath();
  ctx.arc(20 + 14, avatarY - 10, 5, 0, Math.PI * 2);
  ctx.fillStyle = "#22c55e";
  ctx.fill();
  ctx.fillStyle = "#ef4444";
  ctx.roundRect(W - 50, 177, 36, 18, 9);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "bold 10px sans-serif";
  ctx.fillText("12 new", W - 47, 190);

  // Stat bars
  const statY = 232;
  ctx.fillStyle = config.bar;
  ctx.fillRect(0, 220, W, 90);
  ctx.fillStyle = config.heroText;
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("Performance", 20, 238);
  const stats = config.stats || [
    { label: "Traffic", pct: 0.78, color: config.accent },
    { label: "Revenue", pct: 0.61, color: config.heroSub },
    { label: "Users", pct: 0.88, color: config.accent },
  ];
  stats.forEach((s, i) => {
    const by = statY + 14 + i * 22;
    ctx.fillStyle = config.urlBg;
    ctx.roundRect(20, by, W - 100, 10, 5);
    ctx.fill();
    ctx.fillStyle = s.color;
    ctx.roundRect(20, by, (W - 100) * s.pct, 10, 5);
    ctx.fill();
    ctx.fillStyle = config.urlText;
    ctx.font = "10px sans-serif";
    ctx.fillText(s.label, 20, by - 2);
    ctx.fillStyle = config.heroText;
    ctx.font = "bold 10px sans-serif";
    ctx.fillText(Math.round(s.pct * 100) + "%", W - 72, by + 9);
  });

  // Cards row
  const cardY = 322;
  const cardW = (W - 56) / 3;
  for (let i = 0; i < 3; i++) {
    const cx = 16 + i * (cardW + 12);
    ctx.fillStyle = config.card;
    ctx.roundRect(cx, cardY, cardW, 108, 8);
    ctx.fill();
    const imgGrad = ctx.createLinearGradient(
      cx,
      cardY + 6,
      cx + cardW - 12,
      cardY + 54,
    );
    imgGrad.addColorStop(0, config.heroImgA);
    imgGrad.addColorStop(1, config.heroImgB);
    ctx.fillStyle = imgGrad;
    ctx.roundRect(cx + 6, cardY + 6, cardW - 12, 50, 5);
    ctx.fill();
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.arc(cx + cardW * 0.3, cardY + 28, 14, 0, Math.PI * 2);
    ctx.fillStyle = config.accent;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + cardW * 0.7, cardY + 32, 10, 0, Math.PI * 2);
    ctx.fillStyle = config.heroText;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = config.accent + "33";
    ctx.roundRect(cx + 6, cardY + 60, 50, 14, 7);
    ctx.fill();
    ctx.fillStyle = config.accent;
    ctx.font = "8px sans-serif";
    ctx.fillText(["Live", "New", "Hot"][i], cx + 16, cardY + 71);
    ctx.fillStyle = config.heroText;
    ctx.fillRect(cx + 6, cardY + 80, cardW * 0.85, 7);
    ctx.fillStyle = config.heroSub;
    ctx.fillRect(cx + 6, cardY + 93, cardW * 0.6, 5);
  }

  // Footer nav
  ctx.fillStyle = config.bar;
  ctx.fillRect(0, H - 36, W, 36);
  config.navItems.forEach((item, i) => {
    ctx.fillStyle = i === 0 ? config.accent : config.navText;
    ctx.font = i === 0 ? "bold 11px sans-serif" : "11px sans-serif";
    ctx.fillText(item, 20 + i * 110, H - 14);
    if (i === 0) {
      ctx.fillStyle = config.accent;
      ctx.fillRect(20, H - 4, 30, 2);
    }
  });

  return new THREE.CanvasTexture(cvs);
}
