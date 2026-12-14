# Component testing

Use approved component design and props, actual user interactions and accessible labels/roles. Test default and required variants, loading/error/empty/disabled states, keyboard behavior, focus management, validation, controlled inputs, ref forwarding where public contract, and callbacks with observable effects. Prefer Testing Library queries by role/name or label; use explicit test IDs only when semantic queries are unsuitable. Avoid brittle CSS selectors, arbitrary sleeps or snapshots of large markup as sole evidence.

Illustrative React Testing Library example (requires existing configured runner/user-event):
```tsx
const user = userEvent.setup();
render(<ContactForm onSubmit={submit} />);
await user.type(screen.getByRole('textbox', {name: /email/i}), 'qa@example.test');
await user.click(screen.getByRole('button', {name: /send/i}));
await screen.findByRole('status');
expect(submit).toHaveBeenCalledWith(expect.objectContaining({email: 'qa@example.test'}));
```
Adapt to actual accessible roles, approved validation and submission result; a mock callback is not backend delivery proof. Include invalid form, server error, duplicate click while pending, and focus recovery. For FAQ check open and closed states plus keyboard; for modal verify focus entry, Escape where required, restore and background isolation; use browser checks for layout/scroll. For menus/sidebar verify approved directional motion in browser and current state semantics here. Verify button hover/focus against approved design rather than injecting style fixes. Storybook stories may represent states if already approved, but still test actual application wiring. React component identity and hook state matter on prop changes and navigation. Next server components and browser APIs may require integration/E2E rather than DOM emulation. Separate computed layout/browser motion evidence from simulated DOM results.
