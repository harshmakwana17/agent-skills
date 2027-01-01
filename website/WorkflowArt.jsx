import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { usePlayer } from "./player";

// Original vector scenes in a shared 500 x 320 Lottie coordinate space.
// The first and last keys coincide so a scene can idle between scroll steps.
const frames = 144;
const fixed = (k) => ({ a: 0, k });
const color = (hex) =>
  fixed([...hex.match(/../g).map((x) => parseInt(x, 16) / 255), 1]);
const ink = "151416",
  surface = "242429",
  line = "565358",
  white = "fff2e7",
  orange = "ff773d",
  mint = "91efc5";
function loop(...values) {
  return {
    a: 1,
    k: values.map((s, i) => ({
      t: Math.round((i * frames) / (values.length - 1)),
      s,
      ...(i < values.length - 1
        ? { e: values[i + 1], o: { x: 0.36, y: 0 }, i: { x: 0.64, y: 1 } }
        : {}),
    })),
  };
}
const slide = (x, y, dx, dy) => loop([x, y], [x + dx, y + dy], [x, y]);
const motion = (p, r = 0, o = 100) => ({
  p: Array.isArray(p) ? fixed(p) : p,
  a: fixed([0, 0]),
  s: fixed([100, 100]),
  r: fixed(r),
  o: typeof o === "number" ? fixed(o) : o,
});
function shape(path, fill, outline, weight = 1) {
  const it = [path];
  if (fill) it.push({ ty: "fl", c: color(fill), o: fixed(100), r: 1 });
  if (outline)
    it.push({
      ty: "st",
      c: color(outline),
      w: fixed(weight),
      o: fixed(100),
      lc: 2,
      lj: 2,
    });
  it.push({ ty: "tr", ...motion([0, 0]) });
  return { ty: "gr", it };
}
function box(x, y, w, h, r, fill, border) {
  return shape(
    { ty: "rc", p: fixed([x, y]), s: fixed([w, h]), r: fixed(r) },
    fill,
    border,
  );
}
const dot = (x, y, r, fill) => box(x, y, r * 2, r * 2, r, fill);
function path(points, stroke = white, width = 3, fill = null) {
  // Lottie converts each handle in place. Give each side its own coordinates.
  const flat = () => points.map(() => [0, 0]);
  return shape(
    { ty: "sh", ks: fixed({ v: points, i: flat(), o: flat(), c: !!fill }) },
    fill,
    stroke,
    width,
  );
}
const rail = (x, y, w, fill = line, h = 6) =>
  box(x + w / 2, y, w, h, h / 2, fill);
function layer(name, position, shapes, angle = 0, opacity = 100) {
  return {
    nm: name,
    ty: 4,
    ip: 0,
    op: frames,
    st: 0,
    sr: 1,
    ks: motion(position, angle, opacity),
    shapes: shapes.reverse(),
  };
}
const windows = (x, y) => [
  dot(x, y, 3.5, orange),
  dot(x + 13, y, 3.5, "746c6a"),
  dot(x + 26, y, 3.5, line),
];
const tick = (x, y, c = ink) =>
  path(
    [
      [x - 8, y],
      [x - 2, y + 6],
      [x + 9, y - 6],
    ],
    c,
    3.5,
  );
function plan() {
  const nodes = [
    [84, 160],
    [246, 74],
    [246, 246],
    [410, 160],
  ];
  const layers = [];
  for (const sign of [-1, 1]) {
    const y = 160 + 86 * sign;
    layers.push(
      layer(
        "Branch",
        [0, 0],
        [
          path(
            [
              [84, 160],
              [161, 160],
              [161, y],
              [330, y],
              [330, 160],
              [410, 160],
            ],
            sign < 0 ? orange : line,
            2,
          ),
        ],
      ),
    );
    layers.push(
      layer(
        "Signal",
        loop(
          [84, 160],
          [161, 160],
          [161, y],
          [330, y],
          [330, 160],
          [410, 160],
          [410, 160],
        ),
        [dot(0, 0, 5, sign < 0 ? white : orange)],
        0,
        loop([0], [100], [100], [100], [100], [0], [0]),
      ),
    );
  }
  nodes.forEach(([x, y], i) => {
    const main = i === 0;
    const last = i === 3;
    const items = [
      box(0, 4, 116, 82, 15, ink),
      box(0, 0, 116, 82, 15, main ? orange : surface, main ? "ffbc91" : line),
    ];
    if (main)
      items.push(
        path(
          [
            [-23, -17],
            [-15, -17],
            [-9, 8],
            [15, 8],
            [22, -10],
            [-11, -10],
          ],
          ink,
          4,
        ),
        dot(-6, 18, 3.5, ink),
        dot(13, 18, 3.5, ink),
      );
    else if (last) items.push(dot(0, 0, 21, mint), tick(0, 0));
    else
      items.push(
        dot(-36, -17, 6, i === 1 ? orange : "d1c8bd"),
        rail(-22, -17, 48, white),
        rail(-41, 5, 80),
        rail(-41, 19, 53),
      );
    layers.push(layer("Checkout step", slide(x, y, 0, i % 2 ? -5 : 5), items));
  });
  return layers;
}
function design() {
  return [
    layer(
      "Phone",
      slide(223, 164, 0, -7),
      [
        box(0, 0, 166, 270, 26, ink, line),
        box(0, 0, 152, 256, 21, surface, "39373a"),
        box(0, -115, 43, 6, 4, ink),
        rail(-57, -89, 64, white, 9),
        box(-40, -50, 36, 36, 8, "584135"),
        rail(-12, -59, 64, "e6cab9"),
        rail(-12, -43, 40),
        rail(-58, -13, 116, line, 2),
        rail(-58, 12, 80),
        rail(-58, 30, 62),
        box(0, 92, 118, 32, 9, orange),
        rail(-25, 92, 50, ink),
      ],
      -6,
    ),
    layer(
      "Card",
      slide(333, 154, 4, 10),
      [
        box(0, 8, 154, 98, 12, "943c1a"),
        box(0, 0, 154, 98, 12, orange, "ffb793"),
        box(-47, -18, 24, 18, 4, "ffe1a8"),
        dot(39, -18, 10, "792e15"),
        dot(51, -18, 10, white),
        ...[0, 1, 2, 3].map((i) => rail(i * 31 - 59, 19, 21, ink, 5)),
      ],
      10,
    ),
    layer(
      "Swatches",
      slide(105, 159, -4, 7),
      [
        box(0, 0, 58, 150, 16, "302f34", line),
        ...[orange, white, "7560c2"].map((c, i) => dot(0, (i - 1) * 45, 15, c)),
      ],
      -8,
    ),
    layer("Cursor", loop([361, 255], [278, 228], [278, 228], [361, 255]), [
      path(
        [
          [-12, -18],
          [22, 3],
          [6, 6],
          [0, 21],
          [-12, -18],
        ],
        ink,
        2,
        white,
      ),
    ]),
  ];
}
function build() {
  const rows = [
    [0, orange, 58, 52],
    [19, white, 48, 72],
    [38, "9ecbb0", 72, 18],
    [38, "bfacfb", 45, 69],
    [19, white, 44, 32],
    [0, orange, 34, 52],
  ];
  return [
    layer(
      "Editor",
      [234, 160],
      [
        box(0, 8, 308, 220, 18, "100f12"),
        box(0, 0, 308, 220, 18, surface, line),
        ...windows(-130, -89),
        rail(-154, -69, 308, line, 1),
        rail(-22, -89, 80),
        ...rows.flatMap(([indent, c, w, v], i) => [
          rail(-132, -43 + 22 * i, 8, line, 4),
          rail(indent - 101, -43 + 22 * i, w, c, 7),
          rail(indent + w - 92, -43 + 22 * i, v, line, 7),
        ]),
      ],
      -3,
    ),
    layer(
      "Caret",
      slide(238, 220, 35, -2),
      [box(0, 0, 3, 14, 1, white)],
      -3,
      loop([100], [10], [100], [10], [100], [10], [100]),
    ),
    layer(
      "Terminal",
      slide(389, 193, 0, -12),
      [
        box(0, 8, 124, 102, 18, "852c12"),
        box(0, 0, 124, 102, 18, orange, "ffc293"),
        path(
          [
            [-32, -18],
            [-12, 0],
            [-32, 18],
          ],
          ink,
          8,
        ),
        rail(0, 19, 29, ink, 8),
      ],
      7,
    ),
    layer(
      "Brackets",
      slide(94, 85, 0, 9),
      [
        box(0, 0, 92, 74, 16, ink, line),
        path(
          [
            [-15, -12],
            [-29, 0],
            [-15, 12],
          ],
          white,
        ),
        path(
          [
            [15, -12],
            [29, 0],
            [15, 12],
          ],
          white,
        ),
        path(
          [
            [-6, 18],
            [6, -18],
          ],
          orange,
          4,
        ),
      ],
      -8,
    ),
  ];
}
function verify() {
  const layers = [];
  for (let i = 0; i < 3; i++) {
    layers.push(
      layer("Test case", slide(201, 91 + 69 * i, -8 + i * 8, -5), [
        box(0, 0, 260, 54, 11, surface, line),
        dot(-100, 0, 13, mint),
        tick(-100, 0),
        rail(-72, -6, 102 + i * 13, white),
        rail(-72, 8, 75, line, 5),
      ]),
    );
  }
  const outline = [
    [0, -97],
    [80, -63],
    [80, -8],
    [70, 33],
    [46, 66],
    [0, 97],
    [-46, 66],
    [-70, 33],
    [-80, -8],
    [-80, -63],
  ];
  layers.push(
    layer(
      "Verified",
      slide(345, 165, 0, -10),
      [
        path(outline, "ffb488", 2, orange),
        path(
          outline.map(([x, y]) => [x * 0.83, y * 0.83]),
          "b2461a",
          1,
          ink,
        ),
        path(
          [
            [-32, -4],
            [-9, 18],
            [33, -26],
          ],
          mint,
          11,
        ),
      ],
      7,
    ),
  );
  layers.push(
    layer(
      "Scan",
      slide(345, 108, 0, 105),
      [rail(-101, 0, 202, "fff3d7", 2)],
      0,
      loop([0], [65], [0], [65], [0]),
    ),
  );
  return layers;
}

function composition(index) {
  const layers = [plan, design, build, verify][index]();
  return {
    v: "5.12.2",
    fr: 30,
    ip: 0,
    op: frames,
    w: 500,
    h: 320,
    assets: [],
    layers: layers.reverse().map((item, i) => ({ ...item, ind: i + 1 })),
  };
}

export default function WorkflowArt({ active, paused }) {
  const target = useRef(null);
  const lottie = usePlayer(target);
  useLayoutEffect(() => {
    const el = target.current;
    if (!lottie) return;
    const player = lottie.loadAnimation({
      container: el,
      renderer: "svg",
      loop: true,
      autoplay: false,
      animationData: composition(active),
    });
    player.goToAndStop(24, true);
    let watch, tween;
    if (!paused) {
      watch = new IntersectionObserver(([entry]) =>
        entry.isIntersecting ? player.play() : player.pause(),
      );
      watch.observe(el);
      tween = gsap.fromTo(
        el,
        { opacity: 0, scale: 0.93, y: 12 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.62,
          ease: "power3.out",
          clearProps: "opacity,transform",
        },
      );
    }
    return () => {
      watch?.disconnect();
      tween?.revert();
      player.destroy();
    };
  }, [active, paused, lottie]);
  return (
    <div className="workflow-art" aria-hidden="true">
      <div className="orbit-rings" />
      <div className="illustration" ref={target} data-scene={active} />
    </div>
  );
}
