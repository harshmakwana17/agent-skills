# Reusable component architecture

## Design from real consumers
For each repeated pattern, document name, responsibility, consumers, semantic element, props/slots, required variants/states, tokens, keyboard/touch behavior and tests. Reuse existing module where possible. Extract when there is stable shared behavior or visual contract; avoid abstraction around every div. Do not speculate extra variants. Keep component names PascalCase, class names role-based. Define only meaningful public props; keep layout-specific details at the call site when appropriate.

## Example: exactly two approved button variants
Illustrative React/TypeScript with Tailwind v4 token utilities from the CSS integration reference; adapt to chosen language and actual token names. No added dependency.

```tsx
import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary';
const variants: Record<Variant, string> = {
  primary: 'is-primary bg-action text-action-text hover:bg-action-hover border-transparent',
  secondary: 'is-secondary bg-transparent border-current hover:border-action-hover',
};

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & {
  variant?: Variant;
};
export function Button({ variant = 'primary', type = 'button', ...props }: Props) {
  return (
    <button
      {...props}
      type={type}
      className={`button inline-flex items-center justify-center border px-5 py-3 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 motion-reduce:transition-none ${variants[variant]}`}
    />
  );
}
```

Border width stays constant; no hover scale or motion. Validate actual foreground/background contrast and resting outline for each approved variant. Transparent border only if approved resting design; not for introducing a new hover outline. Disabled/pending behaviors and accessible names require actual feature contracts. Use anchor/framework Link for navigation instead of forcing button semantics; share approved styling or a reusable variant mapping rather than nesting interactive controls. Do not allow arbitrary prop overrides to bypass interaction policy.

## Single source of implementation
Style Guide: import Button from its real module and display both variants using safe example actions. Product page: import the exact same module, use approved variant and real handler. Do not make StyleGuideButton or copy the markup in Hero. Verify same module imports and computed styles, not merely same class names. Component contract updates require affected-consumer review, shared update and guide synchronization.

## Shared vs local
Navbar, footer, frequently repeated sections, form controls, accordion and dialog may be shared when approved. A unique hero can remain a feature component. A shared page shell or layout utility prevents repeating layout decisions; no requirement to abstract all one-off sections. Distinguish component variant, responsive state, visual state and business/permission state. Test real content lengths and no duplicate IDs when multiple instances render.
