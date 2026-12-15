# Image and Video Optimization

Inventory hero/LCP, CMS, decorative, content, background and video assets with dimensions, rendered sizes, transfer bytes, codec, transparency, color profile, aspect ratio, crop, alt text and license. Preserve original source assets and approved visual quality. Do not overwrite originals or replace media without permission.

## Images
Use correctly sized responsive sources (`srcset`/`sizes` or framework-native equivalents), explicit intrinsic dimensions or aspect ratio, art direction via picture where necessary and modern codecs where supported. Compare AVIF/WebP with existing format at comparable perceived fidelity, accounting for decoding cost, transparency and fallback. SVG is appropriate for vector artwork; sanitize untrusted SVG according to security policy, not merely compress it. Preserve text legibility, fine gradients and brand colors. Check mobile crop and high-DPR rendering.

Identify actual LCP candidate per route/device. Make critical image discoverable early and avoid lazy loading it. Use fetch priority/preload selectively when supported; ensure chosen responsive source matches preload to avoid duplicate requests. Lazy-load genuinely below-fold media with reserved space, but verify scroll experience, anchors and galleries. Prefer native CMS/platform responsive image controls when compatible. Do not make hero image disappear behind JavaScript.

## Video and 3D assets
Measure initial and subsequent media bytes, decode CPU, playback stalls and poster LCP. Use appropriate poster, codec/resolution/bitrate and preload policy. Preserve approved autoplay/mute/loop controls, captions, audio, fallback, reduced-motion and mobile behavior. Do not replace video with image solely for score unless approved. Prefer progressive/streamed delivery where supported and cost justified. 3D geometry/texture compression can shift cost to decoding; benchmark full loading/rendering tradeoff.

## Verification
Compare same scene/viewport screenshots and playback, image dimensions, network bytes, visual fidelity, actual LCP, CLS and accessibility. Review CDN caching and asset invalidation. Keep asset manifest mapping original to optimized variants, fallback and rollback. Do not claim savings before measuring actual transfer.
