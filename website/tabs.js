// A callback ref measures only the mounted tab group and its active button.
export function tabMotion(group) {
  if (!group) return;
  function measure(group) {
    const current = group.querySelector("button[aria-pressed=true]");
    if (!current || !current.offsetWidth) return;
    const {
      offsetLeft: x,
      offsetTop: y,
      offsetWidth: w,
      offsetHeight: h,
    } = current;
    const prev = group.dataset.x;
    group.style.setProperty("--tab-x", x + "px");
    group.style.setProperty("--tab-y", y + "px");
    group.style.setProperty("--tab-w", w + "px");
    group.style.setProperty("--tab-h", h + "px");
    group.dataset.x = x;
    if (
      prev !== undefined &&
      prev != x &&
      !document.querySelector("#home.paused") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      current.animate(
        [
          { transform: "scale(.96)" },
          { transform: "scale(1.04)" },
          { transform: "scale(1)" },
        ],
        { duration: 420, easing: "ease-out" },
      );
    }
  }

  const size = new ResizeObserver(() => measure(group));
  const selection = new MutationObserver(() => measure(group));
  size.observe(group);
  for (const button of group.querySelectorAll("button")) size.observe(button);
  selection.observe(group, {
    subtree: true,
    attributes: true,
    attributeFilter: ["aria-pressed"],
  });
  measure(group);
  return () => {
    size.disconnect();
    selection.disconnect();
  };
}
