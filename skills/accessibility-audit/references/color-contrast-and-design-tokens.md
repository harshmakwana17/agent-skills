# Color contrast and design tokens

Measure actual rendered foreground against the background immediately behind it. Normal text minimum 4.5:1 (1.4.3 AA); large text minimum 3:1 (18pt regular or 14pt bold, or equivalent). Relevant component/state identification and meaningful graphics require 3:1 against adjacent colors under 1.4.11, subject to exceptions. Inactive controls, incidental text, logotypes and essential graphical presentation have criterion-specific exceptions; do not blanket exempt all muted text or placeholder instructions. Evaluate non-color cues (1.4.1).

For sRGB solid opaque colors calculate relative luminance: convert each channel to [0,1], then linearize via c/12.92 if c <= 0.04045, otherwise ((c+0.055)/1.055)^2.4. L=0.2126R+0.7152G+0.0722B. Ratio=(Llighter+0.05)/(Ldarker+0.05). Do not round a failing ratio into a pass. For transparency composite actual layers; for gradients, video or images inspect worst relevant background across states and frames. Do not infer contrast from token names.

Audit body text, links, icons, input borders where needed, error state, hover, active, focus, selected, placeholder and charts. Check color-only meaning, forced colors and light/dark modes. Preserve branding: propose adjusted text token, opaque backing, localized gradient scrim or alternate accessible variant with evidence. Do not recolor entire design unapproved. Reuse approved style guide and token mapping; verify all consumers and visual regressions.

Report exact colors, ratio, size/weight, state, background, criterion, measurement method and suggested tokens. If rendered color cannot be determined, mark NEEDS REVIEW rather than guessing. For focus visibility see [focus](focus-management.md).
