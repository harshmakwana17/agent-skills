import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

// Coordinates match the curve of the planetary rim in horizon.webp.
function rim(x) {
  return 0.693 + 0.63 * (x - 0.5) ** 2;
}

export default function Atmosphere({ paused, studio = false }) {
  const ref = useRef(null);
  const elapsed = useRef(0);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const atlas = new Image();
    const narrow = matchMedia("(max-width:900px)");
    let visible = false,
      ready = false,
      last = 0,
      nextFrame = 0;
    // Render at a modest resolution. Screen blending keeps the surface dark.
    function render() {
      const w = canvas.width,
        h = canvas.height / 0.625,
        t = elapsed.current;
      const scale = !studio && narrow.matches ? 1.3 : 1;
      const surface = (x) => h * rim(0.5 + (x - 0.5) / scale);
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      // The visible canvas covers only the horizon band, from 25% to 87.5%.
      ctx.translate(0, -h * 0.25);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w, 0);
      ctx.lineTo(w, surface(1));
      ctx.quadraticCurveTo(
        0.5 * w,
        2 * surface(0.5) - surface(0),
        0,
        surface(0),
      );
      ctx.clip();
      ctx.globalCompositeOperation = "lighter";
      // Stagger overlapping plumes with different lifetimes, spin and wind.
      const plumes = narrow.matches ? 20 : 28;
      for (let i = 0; i < plumes; i++) {
        const seed = i * 0.618034;
        const age = (t / (8 + (i % 7)) + seed) % 1;
        const x = (i + 0.5) / plumes;
        const wind = Math.sin(seed * 19 + age * 3) * age * 0.036;
        const size = (0.13 + 0.17 * age) * Math.min(w * 1.42, h * 1.9);
        ctx.save();
        ctx.translate(
          (x + wind) * w,
          surface(x) - age * h * (0.07 + 0.022 * (i % 5)),
        );
        ctx.rotate(seed + age * (i % 2 ? 1.3 : -1.2));
        ctx.globalAlpha =
          Math.sin(age * Math.PI) ** 1.6 *
          (studio ? 0.21 : 0.32) *
          (36 / plumes) *
          (0.6 + Math.abs(x - 0.5));
        ctx.drawImage(
          atlas,
          (i % 4) * 384,
          0,
          384,
          384,
          -size / 2,
          -size / 2,
          size,
          size,
        );
        ctx.restore();
      }
      ctx.fillStyle = "#ffb56e";
      for (let i = 0; i < 72; i++) {
        const age = (t / (4 + (i % 6)) + i * 0.379) % 1;
        const x = ((i * 0.618034) % 1) + Math.sin(i + age * 6) * age * 0.015;
        const y = surface(x) - h * age * (0.07 + 0.025 * (i % 6));
        ctx.globalAlpha =
          Math.sin(age * Math.PI) * (0.48 + 0.28 * Math.sin(i + t * 4));
        ctx.fillRect(x * w, y, 1, 1 + (i % 3));
      }
      // A low sun skims the rim, with a longer horizontal lens flare.
      const x = studio
        ? 0.5 + 0.39 * Math.sin(t * 0.24 - 1)
        : 0.5 + 0.19 * Math.sin(t * 0.18 + 0.6);
      ctx.translate(x * w, surface(x));
      ctx.scale(1, 0.23);
      const light = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.145);
      light.addColorStop(0, "#fff7cb");
      light.addColorStop(0.09, "#ffbe68cf");
      light.addColorStop(0.38, "#ff5d1638");
      light.addColorStop(1, "#ff4c0000");
      ctx.fillStyle = light;
      ctx.fillRect(-w * 0.15, -w * 0.15, w * 0.3, w * 0.3);
      ctx.restore();
    }
    function tick(time) {
      // Keep a stable cadence even if a display frame arrives slightly early.
      if (time < nextFrame) return;
      nextFrame = Math.max(nextFrame + 1 / 30, time + 1 / 60);
      elapsed.current += Math.min(time - last, 0.07);
      last = time;
      render();
    }
    function sync() {
      gsap.ticker.remove(tick);
      if (!visible || !ready) return;
      last = gsap.ticker.time;
      nextFrame = last + 1 / 30;
      render();
      if (!paused) gsap.ticker.add(tick);
    }
    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = canvas;
      const scale = Math.min(1, 840 / w, 375 / h);
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      sync();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    atlas.onload = () => {
      ready = true;
      sync();
    };
    atlas.src = "./vapor.webp";
    return () => {
      atlas.onload = null;
      observer.disconnect();
      resize.disconnect();
      gsap.ticker.remove(tick);
    };
  }, [paused, studio]);
  return <canvas className="atmosphere" ref={ref} aria-hidden="true" />;
}
