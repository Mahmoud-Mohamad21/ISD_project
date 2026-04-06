import React, { useRef, useEffect } from "react";

export default function GuestThreeScene({ t }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !window.THREE) return;
    const THREE = window.THREE;
    const W = window.innerWidth;
    const H = window.innerHeight;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 200);
    camera.position.set(0, 0, 20);

    // ── NEW COLORS — works on white or dark backgrounds ──
    const COLOR1 = new THREE.Color("#8BA7C7"); // soft steel blue
    const COLOR2 = new THREE.Color("#B8A9D9"); // soft lavender

    const helixPts = 160;
    const helixGroups = [];
    for (let strand = 0; strand < 2; strand++) {
      const spheres = [];
      for (let i = 0; i < helixPts; i++) {
        const tt = i / (helixPts - 1);
        const angle = tt * Math.PI * 8 + strand * Math.PI;
        const radius = 2.2;
        const y = (tt - 0.5) * 22;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const size = 0.06 + Math.random() * 0.06;
        const geo = new THREE.SphereGeometry(size, 6, 6);
        const col = COLOR1.clone().lerp(COLOR2, tt);
        const mat = new THREE.MeshStandardMaterial({
          color: col, emissive: col, emissiveIntensity: 0.5,
          metalness: 0.6, roughness: 0.2,
          transparent: true, opacity: 0.7 + Math.random() * 0.3,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        mesh.userData = { baseAngle: angle, baseY: y, tt, strand };
        scene.add(mesh);
        spheres.push(mesh);
      }
      helixGroups.push(spheres);
    }

    // ── LINES REMOVED ──

    // Floating dust particles
    const dustN = 15000;
    const dp = new Float32Array(dustN * 3);
    const dc = new Float32Array(dustN * 3);
    for (let i = 0; i < dustN; i++) {
      dp[i * 3]     = (Math.random() - 0.5) * 30;
      dp[i * 3 + 1] = (Math.random() - 0.5) * 30;
      dp[i * 3 + 2] = (Math.random() - 0.5) * 14;
      const c = COLOR1.clone().lerp(COLOR2, Math.random());
      dc[i * 3]     = c.r;
      dc[i * 3 + 1] = c.g;
      dc[i * 3 + 2] = c.b;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dp, 3));
    dustGeo.setAttribute("color",    new THREE.BufferAttribute(dc, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        size: 0.038, vertexColors: true,
        transparent: true, opacity: 0.4,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }),
    );
    scene.add(dust);

    scene.add(new THREE.AmbientLight(0x1a1a2e, 1.2));
    const pl1 = new THREE.PointLight("#8BA7C7", 4, 30);
    pl1.position.set(0, 0, 5);
    scene.add(pl1);
    const pl2 = new THREE.PointLight("#B8A9D9", 2, 20);
    pl2.position.set(-8, 6, -3);
    scene.add(pl2);

    let mouseX = 0, mouseY = 0;
    const onMM = (e) => {
      mouseX =  e.clientX / window.innerWidth  - 0.5;
      mouseY = -(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMM);

    let animId;
    const clock = new THREE.Clock();
    function animate() {
      animId = requestAnimationFrame(animate);
      const e = clock.getElapsedTime();
      helixGroups.forEach((strand, si) => {
        strand.forEach((mesh) => {
          const { tt } = mesh.userData;
          const angle = tt * Math.PI * 8 + si * Math.PI + e * 0.18;
          mesh.position.x = Math.cos(angle) * 2.2;
          mesh.position.z = Math.sin(angle) * 2.2;
          mesh.material.emissiveIntensity =
            0.3 + Math.sin(e * 1.2 + tt * Math.PI * 4) * 0.25;
        });
      });
      dust.rotation.y = e * 0.012;
      dust.rotation.x = Math.sin(e * 0.04) * 0.04;
      camera.position.x += (mouseX * 3 - camera.position.x) * 0.02;
      camera.position.y += (mouseY * 2 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }
    animate();

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMM);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  return React.createElement("canvas", {
    ref: canvasRef,
    style: {
      position: "fixed", top: 0, left: 0,
      width: "100vw", height: "100vh",
      pointerEvents: "none", zIndex: 0,
    },
  });
}