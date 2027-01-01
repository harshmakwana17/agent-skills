import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import Picker from "./Picker";

// Project ellipses through a tilted orbital plane. The far side shrinks and
// passes behind the star. Only transforms change during playback.
export default function Galaxy({
  groups,
  group,
  selectDomain,
  skill,
  choose,
  paused,
}) {
  const plane = useRef(null);
  const [spin, toggle] = useState(true);
  const angle = useRef(0);
  const hues = [25, 210, 14, 260, 167, 46, 335, 189, 10, 69];
  useEffect(() => {
    const el = plane.current;
    const nodes = [...el.querySelectorAll("button")];
    const positions = group.members.map((_, i) => [
      i % 2 ? 0.46 : 0.3,
      (i * 2 * Math.PI) / nodes.length,
    ]);
    let raf,
      prior = 0,
      visible = false;
    let width, height;
    function draw(now) {
      const playing =
        spin && !paused && visible && !el.matches(":hover,:focus-within");
      if (playing && prior)
        angle.current += Math.min(60, now - prior) * 0.000087;
      prior = now;

      positions.forEach(([radius, offset], i) => {
        const a = offset + angle.current;
        const z = Math.sin(a) * radius;
        const scale = 1 / (1 - z * 0.38);
        const x = radius * Math.cos(a) * width * scale;
        const y = z * height * 0.84 * scale;
        nodes[i].style.transform =
          "translate(-50%,-50%) translate3d(" +
          x +
          "px," +
          y +
          "px,0) scale(" +
          scale +
          ")";
        nodes[i].style.zIndex = z < 0 ? 1 : 3;
      });
      if (playing) raf = requestAnimationFrame(draw);
    }
    const update = () => {
      cancelAnimationFrame(raf);
      prior = 0;
      width = el.clientWidth;
      height = el.clientHeight;
      draw(0);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const resize = new ResizeObserver(update);
    const events = ["pointerenter", "pointerleave", "focusin", "focusout"];
    events.forEach((name) => el.addEventListener(name, update));
    observer.observe(el);
    resize.observe(el);
    update();
    return () => {
      events.forEach((name) => el.removeEventListener(name, update));
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [group, spin, paused]);
  return (
    <div className="galaxy">
      <div className="ck-between">
        <Picker
          label="Galaxy domain"
          options={groups.map((g) => [g.id, g.short])}
          value={group.id}
          change={selectDomain}
          paused={paused}
        />
        {!paused && (
          <button className="ck-btn" onClick={() => toggle(!spin)}>
            {spin ? <Pause /> : <Play />}
            {spin ? "Pause" : "Orbit"}
          </button>
        )}
      </div>
      <div className="orbit-field" ref={plane}>
        <div className="orbit-sun" aria-hidden="true" />
        {group.members.map((s, i) => (
          <button
            key={s.slug}
            aria-label={s.title}
            aria-pressed={s === skill}
            onClick={() => choose(s)}
            style={{ "--hue": hues[i] }}
          >
            <i />
            <span>{s.title}</span>
            <b>{i + 1}</b>
          </button>
        ))}
      </div>
      <div className="ck-code">Select a planet to inspect its skill</div>
      <div className="galaxy-index">
        {group.members.map((s, i) => (
          <button
            key={s.slug}
            aria-pressed={s === skill}
            onClick={() => choose(s)}
          >
            <b style={{ color: "hsl(" + hues[i] + " 84% 72%)" }}>{i + 1}</b>
            {s.title}
          </button>
        ))}
      </div>
    </div>
  );
}
