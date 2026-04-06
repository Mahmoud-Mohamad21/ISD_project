import React, { useRef, useEffect } from "react";
import { WINDOW_DATA, SITE_CONFIGS } from "../constants/demo";
import { polyfillRoundRect, makeWebsiteTexture } from "../utils/helpers";
 
export default function UserThreeScene() {
  const canvasRef  = useRef(null);
  const mouseRef   = useRef({ x: 0, y: 0 });
  const rafRef     = useRef(null);
  const cleanupRef = useRef([]);
 
  useEffect(() => {
    polyfillRoundRect();
    let THREE;
    let cancelled = false;
 
    import("https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.module.js")
      .then((mod) => {
        if (cancelled) return;
        THREE = mod;
        initScene(THREE);
      })
      .catch((err) => console.error("Three.js failed to load:", err));
 
    function initScene(THREE) {
      const canvas = canvasRef.current;
      if (!canvas) return;
 
      // ─── Sizing helpers ──────────────────────────────────────────────────
      // For a position:fixed full-screen canvas, clientWidth/clientHeight and
      // CSS 100vw/100vh are always "full screen" — they don't reflect the
      // visible viewport when the mobile browser chrome (address bar, nav bar)
      // appears or disappears, or when orientation changes.
      // window.innerWidth/innerHeight is the only value that actually tracks
      // the visible viewport on mobile correctly.
      const getW = () => window.innerWidth;
      const getH = () => window.innerHeight;
 
      // ─── Renderer ────────────────────────────────────────────────────────
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(getW(), getH());
      cleanupRef.current.push(() => renderer.dispose());
 
      // ─── Scene / Camera ──────────────────────────────────────────────────
      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, getW() / getH(), 0.1, 200);
      camera.position.set(0, 0, 20);
 
      // ─── Resize handler ──────────────────────────────────────────────────
      // Debounced so rapid mobile-scroll / chrome-hide events don't thrash.
      let resizeTimer = null;
      const handleResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          const w = getW();
          const h = getH();
          renderer.setSize(w, h);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        }, 100);
      };
 
      // window "resize" fires on orientation change and browser-chrome toggle.
      window.addEventListener("resize", handleResize);
 
      // visualViewport "resize" fires specifically when the on-screen keyboard
      // appears/disappears and when iOS Safari's bottom bar animates in/out —
      // cases that window "resize" sometimes misses.
      if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", handleResize);
        cleanupRef.current.push(() =>
          window.visualViewport.removeEventListener("resize", handleResize)
        );
      }
 
      // ResizeObserver on document.body catches layout shifts caused by
      // dynamic sidebars, modals, or any container that wraps the canvas.
      const ro = new ResizeObserver(handleResize);
      ro.observe(document.body);
      cleanupRef.current.push(() => {
        window.removeEventListener("resize", handleResize);
        clearTimeout(resizeTimer);
        ro.disconnect();
      });
 
      // ─── Window meshes ───────────────────────────────────────────────────
      const windowMeshes = [];
      WINDOW_DATA.forEach((d) => {
        const group = new THREE.Group();
        const tex   = makeWebsiteTexture(THREE, SITE_CONFIGS[d.site]);
 
        const bodyMat = new THREE.MeshBasicMaterial({
          map: tex, transparent: true, opacity: 0.93, side: THREE.DoubleSide,
        });
        group.add(new THREE.Mesh(new THREE.PlaneGeometry(d.w, d.h), bodyMat));
 
        const borderMat = new THREE.LineBasicMaterial({
          color: d.color, transparent: true, opacity: 0.9,
        });
        const border = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.PlaneGeometry(d.w + 0.06, d.h + 0.06)),
          borderMat
        );
        border.position.z = 0.01;
        group.add(border);
 
        const cornerSize = 0.5;
        [
          [-d.w / 2,  d.h / 2],
          [ d.w / 2,  d.h / 2],
          [-d.w / 2, -d.h / 2],
          [ d.w / 2, -d.h / 2],
        ].forEach(([cx, cy]) => {
          const sx = cx > 0 ? -1 : 1;
          const sy = cy > 0 ? -1 : 1;
          const pts = [
            new THREE.Vector3(cx + sx * cornerSize, cy, 0),
            new THREE.Vector3(cx, cy, 0),
            new THREE.Vector3(cx, cy + sy * cornerSize, 0),
          ];
          group.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints(pts),
              new THREE.LineBasicMaterial({ color: d.color, transparent: true, opacity: 0.5 })
            )
          );
        });
 
        group.position.set(d.x, d.y, d.z);
        group.rotation.set(d.rx, d.ry, d.rz);
        group.userData = {
          baseY: d.y, baseX: d.x,
          speed: 0.4 + Math.random() * 0.4,
          offset: d.site * 1.1,
          borderMat,
        };
        scene.add(group);
        windowMeshes.push(group);
      });
 
      // ─── Starfield ───────────────────────────────────────────────────────
      const starCount = 15000;
      const starPos   = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount * 3; i++) starPos[i] = (Math.random() - 0.5) * 160;
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
      const stars = new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({ color: 0x88ccff, size: 0.07, transparent: true, opacity: 0.65 })
      );
      scene.add(stars);
 
      // ─── Horizon group ───────────────────────────────────────────────────
      const horizonGroup = new THREE.Group();
      const ringColors   = [0x00f5ff, 0x3b82f6, 0x8b5cf6, 0x00d4e8];
 
      for (let r = 0; r < 6; r++) {
        const ringMat = new THREE.MeshBasicMaterial({
          color: ringColors[r % ringColors.length],
          transparent: true, opacity: 0.12 - r * 0.015,
          side: THREE.DoubleSide, depthWrite: false,
        });
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(12 + r * 8, 12 + r * 8 + 0.08, 128),
          ringMat
        );
        ring.rotation.x = -Math.PI / 2.2;
        ring.position.y = -8;
        ring.position.z = -20 - r * 4;
        horizonGroup.add(ring);
      }
 
      const orbData = [
        { x: -18, color: 0x00f5ff, size: 1.8 },
        { x:  -8, color: 0x3b82f6, size: 1.2 },
        { x:   0, color: 0x8b5cf6, size: 2.2 },
        { x:   9, color: 0x00d4e8, size: 1.4 },
        { x:  20, color: 0xe879f9, size: 1.6 },
      ];
      const orbs = [];
 
      orbData.forEach((o) => {
        const orbMat = new THREE.MeshBasicMaterial({
          color: o.color, transparent: true, opacity: 0.06, depthWrite: false,
        });
        const orb = new THREE.Mesh(new THREE.SphereGeometry(o.size, 16, 16), orbMat);
        orb.position.set(o.x, -7.5, -18);
        orb.userData = { baseOpacity: 0.06 };
        horizonGroup.add(orb);
        orbs.push(orb);
 
        const haloMat = new THREE.MeshBasicMaterial({
          color: o.color, transparent: true, opacity: 0.18,
          side: THREE.DoubleSide, depthWrite: false,
        });
        const halo = new THREE.Mesh(
          new THREE.RingGeometry(o.size * 1.4, o.size * 1.6, 64),
          haloMat
        );
        halo.position.set(o.x, -7.5, -18);
        halo.rotation.x = -Math.PI / 2.5;
        halo.userData   = { baseOpacity: 0.18 };
        horizonGroup.add(halo);
        orbs.push(halo);
      });
 
      const beamColors = [0x00f5ff, 0x8b5cf6, 0x3b82f6];
      for (let b = 0; b < 5; b++) {
        const beamMat = new THREE.MeshBasicMaterial({
          color: beamColors[b % beamColors.length],
          transparent: true, opacity: 0.025 + Math.random() * 0.03,
          side: THREE.DoubleSide, depthWrite: false,
        });
        const beam = new THREE.Mesh(
          new THREE.PlaneGeometry(0.3 + Math.random() * 0.4, 12),
          beamMat
        );
        beam.position.set(-20 + b * 10, -3, -16);
        beam.rotation.z = (Math.random() - 0.5) * 0.15;
        beam.userData   = { baseOpacity: beamMat.opacity, phase: b * 0.7 };
        horizonGroup.add(beam);
        orbs.push(beam);
      }
      scene.add(horizonGroup);
 
      // ─── Touch support ───────────────────────────────────────────────────
      // Map touch position to the same mouseRef so parallax works on mobile.
      const container    = canvas.parentElement;
      const onMouseMove  = (e) => {
        const rect = container.getBoundingClientRect();
        mouseRef.current.x = ((e.clientX - rect.left) / rect.width  - 0.5) * 2;
        mouseRef.current.y = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;
      };
      const onMouseLeave = () => { mouseRef.current.x = 0; mouseRef.current.y = 0; };
      const onTouchMove  = (e) => {
        if (!e.touches.length) return;
        const t    = e.touches[0];
        const rect = container.getBoundingClientRect();
        mouseRef.current.x = ((t.clientX - rect.left) / rect.width  - 0.5) * 2;
        mouseRef.current.y = ((t.clientY - rect.top)  / rect.height - 0.5) * 2;
      };
      const onTouchEnd = () => { mouseRef.current.x = 0; mouseRef.current.y = 0; };
 
      container.addEventListener("mousemove",  onMouseMove);
      container.addEventListener("mouseleave", onMouseLeave);
      container.addEventListener("touchmove",  onTouchMove,  { passive: true });
      container.addEventListener("touchend",   onTouchEnd);
      cleanupRef.current.push(() => {
        container.removeEventListener("mousemove",  onMouseMove);
        container.removeEventListener("mouseleave", onMouseLeave);
        container.removeEventListener("touchmove",  onTouchMove);
        container.removeEventListener("touchend",   onTouchEnd);
      });
 
      // ─── Render loop ─────────────────────────────────────────────────────
      const clock = new THREE.Clock();
 
      function animate() {
        rafRef.current = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
 
        stars.rotation.y = t * 0.01;
        stars.rotation.x = t * 0.004;
 
        orbs.forEach((o, i) => {
          if (o.material) {
            o.material.opacity =
              (o.userData.baseOpacity || 0.06) *
              (0.7 + Math.sin(t * 1.1 + i * 0.8) * 0.3);
          }
        });
 
        horizonGroup.children.forEach((child, i) => {
          if (child.geometry?.type === "RingGeometry") {
            child.rotation.z = t * 0.008 * (i % 2 === 0 ? 1 : -1);
          }
        });
 
        windowMeshes.forEach((w) => {
          const d = w.userData;
          w.position.y        = d.baseY + Math.sin(t * d.speed + d.offset) * 0.3;
          w.position.x        = d.baseX + Math.cos(t * d.speed * 0.6 + d.offset) * 0.1;
          d.borderMat.opacity = 0.55 + Math.sin(t * 1.5 + d.offset) * 0.35;
        });
 
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        camera.position.x += (mx * 1.5 - camera.position.x) * 0.03;
        camera.position.y += (-my * 0.8 + 1 - camera.position.y) * 0.03;
        camera.lookAt(0, 0, 0);
 
        renderer.render(scene, camera);
      }
      animate();
    }
 
    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      cleanupRef.current.forEach((fn) => fn());
      cleanupRef.current = [];
    };
  }, []);
 
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        // Use 100% of the visual viewport, not the layout viewport.
        // On mobile, 100vw/100vh can include the browser chrome area.
        width: "100dvw",
        height: "100dvh",
        display: "block",
      }}
    />
  );
}
 