# Look development: materials, lighting and shaders

## Physically based rendering
Start with a reference swatch and approved lighting, not arbitrary parameter stacking. Use MeshStandardMaterial for metallic-roughness; MeshPhysicalMaterial only when features such as clearcoat or transmission materially improve the approved look and fit budget. Metal needs an environment to reflect; matte surfaces need modeled light and appropriate roughness. Maintain correct scale and normals. Use color-managed pipeline: color textures such as base color/emissive generally sRGB; data maps such as roughness/metalness/normal generally no color space. Inspect glTF loader handling and installed Three.js version before overriding metadata. Configure renderer output/tone mapping consistently; avoid double gamma/tone mapping through postprocessing. Match approved visual color in rendered context, not merely matching a hex in a physically lit scene.

| Look | Starting direction (not fixed) | Watch for |
|---|---|---|
| Ceramic | Low metallic, moderate roughness, broad soft key | Washed highlights |
| Brushed metal | Metallic, anisotropic appearance only if supported | Environment and aliasing |
| Dark polished sculpture | Controlled reflections, warm/cool edge light | Black silhouette loss |
| Glass | Transmission/IOR with suitable environment and thickness | Fill-rate, sorting, mobile cost |
| Emissive | Controlled emissive intensity and optional restrained bloom | Clipping and text legibility |

Use key/fill/rim or environment plus accent light; place lights to reveal curvature. Favor baked or inexpensive contact shadows where sufficient. Test shadow bias, map resolution, light count, ambient contrast and background. Reserve expensive real-time shadows and volumetric-looking effects for justified high-tier scenes. Use authorized HDRIs and record rights.

## Shader engineering
Choose ShaderMaterial/RawShaderMaterial for a verified WebGL workflow when stock materials cannot express the effect. TSL/node materials for appropriate WebGPU-compatible versions; confirm feature and fallback support. Do not paste GLSL ShaderMaterial into a WebGPU path assuming compatibility. Check postprocessing backend and custom nodes. Prefer documented stable hooks over fragile internal shader chunk replacements; test upgrades.
- Define inputs: normalized UVs, object/world coordinates, normals, uTime (seconds), uResolution (drawing buffer versus CSS pixels), uPointer (documented coordinate space), uProgress (0–1), palette and strength. Keep units and space explicit.
- Vertex displacement: use sufficient but bounded tessellation, maintain normals/bounds or conservative culling when needed. Fragment noise: choose low octave count and avoid expensive per-pixel loops, texture reads and full-resolution expensive passes. Clamp divisions, avoid NaNs, specify precision where needed and test at low GPU tiers.
- Effects: Fresnel rim, gradient material, subtle noise deformation, dissolve with accessible poster, liquid-like ripple, particles with bounded point size, distortion and wave fields. Begin with a minimal verified effect, profile and add complexity only if required. No generic shader copied without license or source.
- Compile/warm up only when supported and within loading budget. Capture shader compile/link errors and fallback to simple material or poster. Do not suppress errors or claim visual verification from syntax alone.
- Uniform updates should reuse values and avoid allocations. GSAP may own uProgress, frame loop may own uTime, pointer damping may own uPointer; avoid multiple writers. Pause time on hidden/offscreen/reduced-motion when appropriate. Record shader contract and material variants.
