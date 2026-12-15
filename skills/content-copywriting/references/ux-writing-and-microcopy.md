# UX writing and microcopy

Inspect the actual interface, user flow, states, roles, field constraints and accessibility requirements. Write labels using familiar terms and action verbs. Match the visible action to the real result: “Save draft” must not publish. Do not change underlying behavior to make a label true.

For forms use persistent labels, necessary instructions and specific field errors; do not rely on placeholder text or color alone. For empty states explain why the state exists and what action is possible. Distinguish loading, success, partial success, warning, offline and error states. For errors state what happened, what the user can do, and whether data was saved only when verified. Never reveal internal stack traces or credentials.

For destructive actions use explicit object and consequence; do not hide cancellation or opt-out options. Keep permission errors honest without disclosing private resources. Preserve translations, placeholders, variables and accessible names.

Deliver a state-based string table: screen | key | state | current text | proposed text | length | accessibility note | behavior evidence. Verify fit with UI/UX and Accessibility skills; no implementation changes under a writing request.
