# Slider decision and implementation

## Route by evidence

Inspect the source for Splide imports, initialization, options, markup, responsive configuration, extensions, event handlers, sync, controls and styling. A confirmed Splide implementation stays Splide, even if a single screenshot looks simple. Without Splide, use native Webflow Slider for straightforward slides, arrows and dots when the required settings are available. For other existing engines or advanced requirements, explain the gap and confirm the permitted solution. Do not replace a working engine or add a dependency solely for convenience.

## Native Slider

Add a Slider in Designer. Keep Mask > Slide and built-in navigation controls intact. Build the contents with editable Webflow elements and reusable card instances. Configure transitions, timing, swipe, arrows, dots and autoplay to match the approved source. Use content-driven sizing where supported and check tallest content, overflow, touch, focus visibility and accessible control names. Verify the first and last slide, mobile height and passive state with reduced motion. Avoid a script controlling the Slider's own transform.

## Existing Splide

Create this tree using Webflow Div Blocks, typing each required class exactly. Keep Client-First project styles separate from required integration selectors. Use the original hooks if present. Do not paste the slider markup into an Embed.

```text
testimonials_component splide      Div Block, accessible name and data-carousel hook
  testimonials_controls           optional native controls outside track
  splide__track                   Div Block
    splide__list                  Div Block
      splide__slide               Div Block, one per original item
        Testimonial Card          native component instance
      splide__slide
        Testimonial Card
```

Keep track > list > slide as direct children. Check the generated DOM for extra wrappers, CMS siblings, empty states, pagination, conditional visibility and slot output. For dynamic content, use the Collection List Wrapper, Collection List and Collection Items as their corresponding structural nodes only where rendered tags and classes fit the contract. Keep controls and unrelated wrappers outside this chain. Never recreate cloned slides. Do not initialize a Webflow Slider inside this root.

- Preserve the source's compatible pinned Splide version, core styles, options, custom arrows, pagination and extensions. Load the approved library and required CSS once. Use existing project assets first. Keep project-specific styling in the Designer. Match rem-based gaps, visible count, drag, speed, breakpoint direction, rewind/loop, focus, autoplay and sync. Do not invent defaults.
- Keep arrow buttons operable and named. Use a labelled root group or appropriate region. Verify runtime roles, slide announcements, inactive focus handling, duplicate IDs, keyboard navigation, touch, pause and reduced motion. Test the Div-based structure after mounting. Avoid static ARIA that conflicts with plugin-managed roles. Supply a readable fallback when initialization fails.
- Retain working initialization where possible. For a new adapter use one instance per root, guard duplicate mounts, bind controls locally, register extensions before mount, clean up on teardown and refresh after justified content or visibility changes. Do not replace a working setup with this minimal illustrative pattern.

Example for an approved script before the closing body tag, after the dependency, with options provided from the audited source. This helper needs a call for each intended root. Keep a single owner for the registry.

```js
const carousels = new WeakMap();
function mountCarousel(root, options) {
  if (!root || carousels.has(root) || typeof window.Splide !== 'function') return;
  const slides = root.querySelectorAll(':scope > .splide__track > .splide__list > .splide__slide');
  if (slides.length < 2) return;
  const instance = new window.Splide(root, options);
  instance.mount();
  carousels.set(root, instance);
}
function unmountCarousel(root) {
  const instance = carousels.get(root);
  if (instance) instance.destroy(true);
  carousels.delete(root);
}
```

The sample assumes the track is directly under the root. Adjust the query for the verified structure. Provide visible fallback styling for zero or one item, blocked JS and mount errors, including when Splide core CSS starts hidden. Confirm failure recovery in a safe preview. Do not hide all content while waiting for a library.
