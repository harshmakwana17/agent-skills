import React, { useRef, useEffect } from "react";
import { usePlayer } from "./player";

// A small radial burst drawn from eight rounded Lottie shape layers.
function burst() {
  const fixed = (k) => ({ a: 0, k });
  const tween = (start, end) => ({
    a: 1,
    k: [
      { t: 0, s: start, e: end, o: { x: 0.2, y: 0.65 }, i: { x: 0.4, y: 1 } },
      { t: 26, s: end },
    ],
  });
  return {
    v: "5.12.2",
    fr: 48,
    ip: 0,
    op: 27,
    w: 100,
    h: 100,
    assets: [],
    layers: Array.from({ length: 8 }, (_, i) => ({
      ty: 4,
      ind: i + 1,
      ip: 0,
      op: 27,
      st: 0,
      sr: 1,
      ks: {
        o: tween([100], [0]),
        r: fixed(45 * i),
        p: fixed([50, 50, 0]),
        a: fixed([0, 0, 0]),
        s: fixed([100, 100, 100]),
      },
      shapes: [
        {
          ty: "rc",
          p: tween([0, -14], [0, -44]),
          s: fixed([3, 12]),
          r: fixed(1.5),
        },
        { ty: "fl", c: fixed([1, 0.43, 0.15, 1]), o: fixed(100) },
      ],
    })),
  };
}
export default function Spark({ index, paused }) {
  const el = useRef(null),
    animation = useRef(null),
    last = useRef(index);
  const lottie = usePlayer(el);
  useEffect(() => {
    if (paused) return;
    if (!lottie) return;
    const player = lottie.loadAnimation({
      container: el.current,
      renderer: "svg",
      loop: false,
      autoplay: false,
      animationData: burst(),
    });
    player.goToAndStop(26, true);
    animation.current = player;
    return () => {
      player.destroy();
      animation.current = null;
    };
  }, [paused, lottie]);
  useEffect(() => {
    if (last.current !== index) animation.current?.goToAndPlay(0, true);
    last.current = index;
  }, [index]);
  return <span className="spark" ref={el} aria-hidden="true" />;
}
