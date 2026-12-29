# Slider decision and implementation

## Route by evidence

Make one decision per carousel, including CMS lists, nested cards, galleries, testimonials, thumbnails and responsive layouts. Check actual initialization, dependencies, rendered classes, settings and callbacks. An imported library alone does not identify which root uses it.

1. Follow an explicit user choice for Swiper, Splide or native Slider. If this replaces a working engine, confirm the migration boundary unless already authorized. Preserve functionality and remove the previous mount for that root only.
2. Otherwise keep the confirmed source engine, even for a visually simple carousel. If two engines target one root, resolve ownership before writing.
3. For simple unassigned sliders use the native Slider. For new advanced behavior beyond it, propose Swiper first, especially for linked galleries, responsive multi-card views or touch-driven controls. Use Splide when requested or when it fits the approved project setup. Confirm missing decisions before adding dependencies.
4. Use native editable Webflow elements throughout. Load each required library and its matching styles once per page. Never load both just to support a single carousel. Avoid global selectors and unrelated site-wide changes.

## Native Slider

Add a Slider in Designer. Keep Mask > Slide and built-in navigation controls intact. Build the contents with editable Webflow elements and reusable card instances. Configure transitions, timing, swipe, arrows, dots and autoplay to match the approved source. Use content-driven sizing where supported and check tallest content, overflow, touch, focus visibility and accessible control names. Verify the first and last slide, mobile height and passive state with reduced motion. Avoid a script controlling the Slider's own transform.

## Swiper

Construct this standard Swiper layout with native Div Blocks. Preserve approved custom selectors where the installed version uses them. Use semantic controls with accessible names. Keep the actual project styles on Client-First classes.

```text
gallery_component swiper                 Div Block, labelled carousel
  gallery_list swiper-wrapper             Div Block
    gallery_item swiper-slide             Div Block per original slide
      Gallery Card                        native component with props or slots
    gallery_item swiper-slide
      Gallery Card
  gallery_previous                        previous control
  gallery_next                            next control
  gallery_pagination swiper-pagination    optional pagination container
```

- Keep `.swiper > .swiper-wrapper > .swiper-slide` as direct children. In CMS layouts map Collection List Wrapper, Collection List and Collection Item respectively when their rendered structure permits. Keep empty states, navigation and pagination outside the moving wrapper. Inspect the actual DOM before mounting. Keep authorable content accessible with JS disabled, zero or one item, or a missing dependency.
- Preserve the approved Swiper version and loading model. For modular builds include only required modules and matching styles such as Navigation, Pagination, A11y, Keyboard, Thumbs and Autoplay. Reuse an existing bundle where present. Do not import a second bundle or initialize a component twice.
- Map slidesPerView, slidesPerGroup, centeredSlides, spaceBetween, speed, touch behavior and pagination independently. Check breakpoint direction and base. Swiper's numeric breakpoints use minimum widths by default. Do not copy a maximum-width configuration unchanged. Keep loop and effect outside responsive breakpoint overrides. Check the version's loop item-count and grouping requirements. Prefer non-looping behavior if items are insufficient. Never duplicate CMS records to fill space.
- Use one spacing owner. Keep design tokens in rem or clamp(). If the engine needs a number for spaceBetween, derive it from the computed length of a native token-bound measurement, refresh on relevant size changes and avoid adding a second margin or gap. Runtime measurements do not authorize px style declarations.
- Bind previous, next and pagination to concrete elements inside this instance's own controls. Scope keyboard input, test tab order and focus, offer a pause control for autoplay, respect reduced motion and avoid focusable hidden content. Mount thumbnail galleries before linking them to the main instance. Keep paired galleries isolated.
- After CMS filtering, tab reveal, modal opening or relevant content changes, call `update()` on the affected initialized instance once visible. On disposal, remove owned listeners and destroy only the instance your integration created. Preserve source-managed instances.

Example adapter for an approved browser bundle with the above direct-child controls. Pass audited settings, with navigation and pagination options as objects where used. Do not run alongside an existing initializer. Apply fallback styles for blocked scripts and failed mounts.

```js
const ownedSwipers = new WeakMap();
function mountSwiper(root, options = {}) {
  if (!root || typeof window.Swiper !== 'function') return;
  const current = ownedSwipers.get(root);
  if (current && !current.destroyed) return current;
  if (root.swiper && !root.swiper.destroyed) return;
  const local = selector => root.querySelector(':scope > ' + selector);
  const wrapper = local('.swiper-wrapper');
  if (!wrapper || wrapper.querySelectorAll(':scope > .swiper-slide').length < 2) return;
  const prevEl = local('.gallery_previous');
  const nextEl = local('.gallery_next');
  const el = local('.gallery_pagination');
  const config = { ...options };
  config.navigation = prevEl && nextEl && options.navigation !== false
    ? { ...options.navigation, prevEl, nextEl } : false;
  config.pagination = el && options.pagination !== false
    ? { ...options.pagination, el } : false;
  const instance = new window.Swiper(root, config);
  ownedSwipers.set(root, instance);
  return instance;
}
function unmountSwiper(root) {
  const instance = ownedSwipers.get(root);
  if (instance && !instance.destroyed) instance.destroy(true, true);
  ownedSwipers.delete(root);
}
```

## Splide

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
