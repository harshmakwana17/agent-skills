import { useEffect, useState } from "react";
export function usePlayer(target) {
  const [player, setPlayer] = useState(null);
  useEffect(() => {
    let mounted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("./motion-player.mjs")
          .then((module) => {
            if (mounted) setPlayer(() => module.default);
          })
          .catch(() => {
            /* Keep the workflow text available offline. */
          });
      },
      { rootMargin: "480px" },
    );
    observer.observe(target.current);
    return () => {
      mounted = false;
      observer.disconnect();
    };
  }, [target]);
  return player;
}
