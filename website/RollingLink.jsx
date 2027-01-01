import React, { Children, useRef, useEffect } from "react";
import { gsap } from "gsap";

// Keep the anchor and icons still. Each glyph rolls into an identical copy.
function Letters({ text }) {
  return (
    <span className="rolling" aria-hidden="true">
      {text.split(/(\s+)/).map((word, i) =>
        word.trim() ? (
          <span className="roll-word" key={i}>
            {Array.from(word, (char, n) => (
              <span key={n} className="roll-letter" data-letter={char}>
                {char}
              </span>
            ))}
          </span>
        ) : (
          word
        ),
      )}
    </span>
  );
}

export function RollLine({ children }) {
  return (
    <span className="roll-window">
      <span className="roll-letter" data-letter={children}>
        {children}
      </span>
    </span>
  );
}

export default function RollingLink({ children, ...props }) {
  const animation = useRef(null);
  useEffect(() => () => animation.current?.kill(), []);
  function roll(event) {
    if (
      event.pointerType === "touch" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.querySelector("#home.paused") ||
      animation.current?.isActive()
    )
      return;
    const letters = event.currentTarget.querySelectorAll(".roll-letter");
    if (!letters.length) return;
    animation.current = gsap.fromTo(
      letters,
      { yPercent: 0 },
      {
        yPercent: -100,
        duration: 0.42,
        stagger: { amount: Math.min(0.26, letters.length * 0.021) },
        ease: "power3.inOut",
        clearProps: "transform",
      },
    );
  }
  return (
    <a
      aria-label={
        Children.toArray(children)
          .filter((part) => typeof part === "string")
          .join("")
          .trim() || undefined
      }
      {...props}
      onPointerEnter={roll}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) roll(event);
      }}
    >
      {Children.map(children, (child) =>
        typeof child === "string" && child.trim() ? (
          <Letters text={child.trim()} />
        ) : (
          child
        ),
      )}
    </a>
  );
}
