import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";

import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export function revealTitle(title) {
  const split = SplitText.create(title, {
    type: "words",
    mask: "words",
    wordsClass: "hero-word",
    tag: "span",
  });
  const tween = gsap.from(split.words, {
    yPercent: 108,
    duration: 1,
    stagger: 0.14,
    ease: "power4.out",
    onComplete: () => split.revert(),
  });
  return () => {
    tween.kill();
    split.revert();
  };
}

export function reveals() {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", (context) => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        context.reveal(target);
      });
    });
    context.add("reveal", (el) => {
      el.classList.add("entered");
      const marker = el.querySelector(".eyebrow");
      if (marker)
        gsap.fromTo(
          marker,
          { clipPath: "inset(-6px 100% -6px -6px)", x: -6 },
          {
            clipPath: "inset(-6px)",
            x: 0,
            ease: "power3.out",
            duration: 0.68,
            clearProps: "clipPath,transform",
          },
        );
      const heading = el.querySelector("h2");
      if (heading)
        gsap.fromTo(
          heading,
          { clipPath: "inset(0 0 100% 0)", y: 18 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            ease: "power3.out",
            duration: 0.8,
            clearProps: "clipPath,transform",
          },
        );
      if (el.classList.contains("scene-body")) {
        const panel = el.querySelector(".simulator, .workspace");
        if (panel)
          gsap.from(panel, {
            transformPerspective: 1100,
            rotateX: 5,
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
      }
      const items = el.querySelectorAll(
        ".tile,article,.question,.files,.command,.kit-list button,.step-buttons button,.phases button",
      );
      if (items.length)
        gsap.from(Array.from(items).slice(0, 6), {
          y: 16,
          opacity: 0,
          stagger: 0.055,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
    });
    document
      .querySelectorAll(".overview,.panel,.scene-body,.finale")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });
  return () => media.revert();
}

// Drive smooth wheel scrolling from the existing animation clock. Touch,
// hash navigation and keyboard scrolling retain native browser behavior.
export function smoothScroll() {
  const lenis = new Lenis({
    lerp: 0.115,
    prevent: (node) => node.matches?.("dialog, .files > div, #chapters"),
  });
  const frame = (seconds) => lenis.raf(seconds * 1000);
  function interrupt() {
    if (lenis.isScrolling === "smooth") {
      lenis.scrollTo(window.scrollY, { immediate: true });
    }
  }
  gsap.ticker.add(frame);
  window.addEventListener("pointerdown", interrupt, true);
  window.addEventListener("keydown", interrupt, true);
  return () => {
    window.removeEventListener("pointerdown", interrupt, true);
    window.removeEventListener("keydown", interrupt, true);
    gsap.ticker.remove(frame);
    lenis.destroy();
  };
}
