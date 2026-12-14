# Motion and platform integration

## Motion ownership
Use CSS for routine button color transitions and simple disclosures when adequate. Use existing GSAP/Motion engine for approved advanced timelines, heading SplitText mask and stagger, image reveals and scroll effects. Delegate specialized motion design to gsap-motion-animation and 3D scenes to threejs-3d-development if installed. Do not invoke unavailable skills or fabricate tool execution. Never let two libraries write the same transform/property simultaneously. Assign explicit ownership to element or wrapper; button hover must remain color-only even inside animated containers.

Prefer scoped selectors and lifecycle-aware setup. Register plugins only as needed; verify version compatibility. No duplicated Lenis, ticker or ScrollTrigger instances. Clean animations, listeners, ResizeObserver, frame loops, SplitText wrappers, ScrollTriggers and scroll locks on route/unmount. Handle strict-mode remount and responsive reinitialization. Keep text visible if JS or animation fails; do not hide LCP/essential controls behind long entrance effects. Respect reduced motion for both DOM and canvas.

## Platform patterns
- React/Next.js: use component-local state, event handlers and effect cleanup; keep server/client initial markup consistent. Client boundary only where needed. Use approved router and data cache. For exiting components preserve presence until transition completes using verified framework/library APIs; don't unmount at state toggle.
- Vue/Nuxt and Svelte/SvelteKit: use their supported transition and lifecycle APIs; preserve SSR-safe initial state and route cleanup. Verify installed versions before using syntax.
- Vanilla/Astro: semantic HTML, scoped CSS/JS and selective interactivity. Avoid duplicate client bindings after navigation or partial rendering; choose progressive enhancement where possible.
- Webflow: follow installed Webflow skill and approved Client-First names, variables and native interactions where adequate. Verify Designer/public output and breakpoints. For custom scripts state exact insertion point, initialization and cleanup; avoid conflicting native and custom interactions. Do not assume site access or publish.
- WordPress: follow theme/builder structure and approved hooks/assets; enqueue dependencies when appropriate, scope scripts and avoid duplicating builder behavior. Do not edit live site or parent theme without approval.

## 3D and heavy components
Keep semantic UI and essential navigation outside the canvas. Coordinate camera/model motion with DOM reveal timeline, choose static fallback for unsupported or low-power environments where approved, and lazy-load nonessential assets without compromising primary content. Profile actual render behavior. Do not treat a screenshot as evidence of correct interactive rendering.
