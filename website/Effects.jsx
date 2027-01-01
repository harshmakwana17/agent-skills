import React, { useEffect, useRef } from "react";

// Pointer-local texture. No per-frame drawing while the pointer is stationary.
export function PointerField({ paused, letters = false }) {
  const ref = useRef(null);
  useEffect(() => {
    if (paused || !matchMedia("(pointer:fine)").matches) return;
    const canvas = ref.current,
      el = canvas.parentElement,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    let points = [],
      frame,
      x,
      y;
    function resize() {
      canvas.width = el.clientWidth;
      canvas.height = el.clientHeight;
      if (!canvas.width || !canvas.height) return;
      if (letters) {
        const css = getComputedStyle(el);
        ctx.font = css.fontWeight + " " + css.fontSize + " Inter,sans-serif";
        ctx.letterSpacing = css.letterSpacing;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("CoreKit", canvas.width * 0.496, canvas.height * 0.505);
        const mask = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        points = [];
        for (let i = 0; i < canvas.width; i += 4)
          for (let j = 0; j < canvas.height; j += 4)
            if (mask[(j * canvas.width + i) * 4 + 3] > 128) points.push([i, j]);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      } else
        points = Array.from(
          { length: Math.min(canvas.width / 3, 480) },
          (_, i) => [
            ((i * 0.6180339) % 1) * canvas.width,
            ((i * i * 0.12927) % 1) * canvas.height,
          ],
        );
    }
    function draw() {
      frame = null;
      const w = canvas.width,
        h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      if (!letters) {
        el.style.setProperty("--px", (x / w - 0.5) * 16 + "px");
        el.style.setProperty("--py", (y / h - 0.5) * 9 + "px");
      }
      const near = [];
      for (const [u, v] of points) {
        const d = (u - x) ** 2 + (v - y) ** 2;
        if (d > 18000) continue;
        const f = 1 - d / 18000;
        if (letters) {
          ctx.fillStyle = "rgba(255,189,130," + f * 0.86 + ")";
          ctx.fillRect(
            u + (u - x) * f * 0.38,
            v + (v - y) * f * 0.38,
            1.6,
            1.6,
          );
        } else {
          for (const [a, b] of near)
            if ((u - a) ** 2 + (v - b) ** 2 < 5300) {
              ctx.beginPath();
              ctx.moveTo(u, v);
              ctx.lineTo(a, b);
              ctx.strokeStyle = "rgba(255,165,102," + f * 0.32 + ")";
              ctx.stroke();
            }
          near.push([u, v]);
          ctx.fillStyle = "rgba(255,207,162," + f + ")";
          ctx.beginPath();
          ctx.arc(u, v, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    function move(e) {
      const bounds = el.getBoundingClientRect();
      x = e.clientX - bounds.left;
      y = e.clientY - bounds.top;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function clear() {
      cancelAnimationFrame(frame);
      frame = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      el.style.removeProperty("--px");
      el.style.removeProperty("--py");
    }
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", clear);
    return () => {
      ro.disconnect();
      clear();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", clear);
    };
  }, [paused, letters]);
  return <canvas aria-hidden="true" ref={ref} className="pointer-field" />;
}

export function Counter({ value, paused }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (paused) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        obs.disconnect();
        el.animate(
          [
            { transform: "translateY(90%)", opacity: 0 },
            { transform: "translateY(0)", opacity: 1 },
          ],
          { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" },
        );
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, paused]);
  return (
    <b className="rolling-number">
      <span ref={ref}>{value}</span>
    </b>
  );
}
