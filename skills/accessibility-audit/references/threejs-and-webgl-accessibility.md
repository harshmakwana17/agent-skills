# Three.js and WebGL accessibility

Classify canvas as decorative, informative or interactive. Decorative scenes can be excluded from the accessibility tree if no essential information or focusable descendant is hidden. Informative scenes need an accurate text/data alternative describing essential relationships. Interactive scenes require equivalent task access, not a generic canvas aria-label. Preserve visual richness for users who choose it.

Build an interaction inventory: selecting objects, inspecting details, rotating/zooming, navigating stages, dragging, editing, selecting camera views, reading values and exporting. For each, identify meaningful semantic HTML controls, accessible names/states, keyboard and simple-pointer alternatives, status announcements and equivalent outcome. Example: a 3D product configurator can expose named variant buttons, camera preset controls and a DOM summary of current selection and pricing; all purchasing choices must be possible without manipulating the canvas. Synchronize state using one approved source of truth; verify authorization and business rules for both paths.

- Preserve browser keyboard navigation and focus. Don't capture Tab or global shortcuts unnecessarily; offer escape from immersive/editor controls. Test pointer alternatives independently of keyboard.
- Honor motion preferences with approved static/low-motion camera alternatives, no compulsory auto-orbit or parallax. Provide pause controls where applicable and avoid unsafe flashing.
- Test WebGL unavailable/context loss, slow devices and fallback: alternative must contain essential tasks and information, not merely 'WebGL unsupported'. Loading state must be accessible and avoid announcement spam.
- Verify labels, object selection, DOM controls, synchronization, accessible errors and state recovery; record browser/AT and device support. Resource cleanup and performance matter but do not justify withholding accessible content.

Do not claim that a scene is fully accessible solely from a canvas title, keyboard orbit controls or a screenshot. See [motion](gsap-and-lenis-accessibility.md) and [components](accessible-interactive-components.md). Coordinate Three.js and Performance Optimization skills for approved implementation.
