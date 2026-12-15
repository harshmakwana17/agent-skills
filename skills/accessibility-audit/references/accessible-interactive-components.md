# Accessible interactive components

Select native elements or a tested component library before writing custom ARIA. Follow the relevant APG keyboard contract; do not add widget roles without implementing behavior. Record each component's closed/open, selected, disabled, loading, error and mobile states; test every material variant in the actual shared style guide.

| Pattern | Required implementation checks |
| --- | --- |
| Website navigation | Links and disclosure buttons; ordinary navigation is not an application menubar. Current page and expanded states conveyed. |
| Accordion/FAQ | Named heading buttons, expanded state, collapsed content not focusable; Enter/Space, logical Tab order. |
| Modal/dialog | Named dialog, appropriate initial focus, background inert, contained focus, dismissal and restoration. |
| Tabs | Tablist/tab/tabpanel associations, selected state, roving focus and appropriate arrow keys; activation policy based on latency. |
| Menu button | Named trigger, expanded state, appropriate menu navigation and dismissal; only use menu semantics when the interaction matches. |
| Combobox | Label, expanded state, popup association, active option, editing and selection behavior; test async results and no matches. |
| Carousel | Named controls, logical slide access, stop rotation where applicable; don't force focus when slide changes. |
| Tooltip | Available on focus and hover, dismissible where applicable, persistent/hoverable per 1.4.13; no essential pointer-only content. |
| Data grid | Use static table unless genuine interactive grid needed; document row/cell focus, editing, selection and exit. |
| Drag/reorder | Accessible move buttons or other single-pointer alternative plus keyboard access; announce resulting order. |
| Toast | Appropriate status announcement and meaningful recovery; avoid focus stealing and disappearing essential actions. |

Verify keyboard, actual AT, touch, accessible name/role/state, focus lifecycle and visual contrast. Never hide interactive descendants using aria-hidden or simulate all keyboard behavior with click alone. For overlays distinguish modal/nonmodal behavior. Preserve approved FAQ motion, button hover and sidebar direction while addressing real barriers. Use [ARIA](aria-and-accessible-names.md), [focus](focus-management.md) and [APG sources](sources.md). A library label of accessible is not evidence that its configured component passes.
