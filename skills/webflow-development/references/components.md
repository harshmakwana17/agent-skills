# Native components and hierarchical composition

## Choose the editing contract

Identify repeating modules during discovery. Create or reuse actual Webflow Components when content repeats with shared structure or future instances should stay synchronized. Typical examples include navigation, footer, CTA, button, cards, section headers and testimonial layouts. A repeated font or padding alone needs a utility. Retain a one-off section as native structure unless it serves as a reusable shell.

| Editor need | Mechanism |
| --- | --- |
| Same structure and style everywhere | Main component with linked instances |
| Different title, image, link, copy or other supported value | Named component properties, connected to the child setting |
| Optional badge or action | Visibility property where supported, confirm spacing collapses |
| Approved visual or layout alternatives | Native component variants where supported |
| Fixed reusable child inside a parent | Nested component with relevant child controls connected to the parent |
| Different child composition per instance | Named native Slot with component instances inside |
| Repeated data from records | Native CMS with tested bindings |

Keep sensible defaults and clear labels such as Heading, Summary, Image, Action link and Show action. Check supported property types in the current context. Do not assume every HTML attribute or tag can be bound. Separate heading semantics from typography. For varying heading ranks, use a supported tag property or an explicit heading component in a Slot. Never insert a second hidden heading to fake a variant.

## When the user asks for hierarchical components

First ask what should be shared and what must remain editable. A concise question is “Section ke andar cards aur buttons bhi separate linked components chahiye, aur editor ko kaunse blocks add, remove ya reorder karne hain?” Confirm whether nesting is fixed, which regions accept replacements, allowed child types, optional content, CMS needs and update propagation. Read an authorized Navigator screenshot, component panel or supplied design reference only when the owner asks for that inspection. The owner's G10X example is a reference for intent. Its actual internal tree is unverified. Request the particular Navigator and component settings screenshots if exact hierarchy matters. Do not embed private preview URLs in reusable files.

Example proposed hierarchy for an editable services section:

```text
Services Section · main component
  section_services > padding-global > container-large
    Section Heading · fixed nested component
      Eyebrow and Heading · connected properties
    services_grid · native Grid
      Cards · Slot for Service Card instances
        Service Card · main component reused per item
          Image, Title and Description · properties
          Actions · optional Slot
            Button · component with Label and Link
    Footer Action · optional nested Button
```

This is an editor model. Inspect the actual rendered wrappers before relying on grid or flex children. A slot's wrapper may need the layout styles itself. Put the card and its Actions slot inside each `.swiper-slide` or `.splide__slide`. Keep the slide a direct child of `.swiper-wrapper` or `.splide__list` respectively. Do not insert a generic Cards slot or component wrapper between these nodes. Keep navigation targets local to each instance.

## Build and test

1. Check existing main components, consumers, property connections and library ownership. Reuse an exact match. Scope changes to local approved definitions. Shared changes can affect pages beyond the task.
2. Build the smallest genuinely reusable leaf first, then nested blocks and finally any approved section shell. Keep slot depth purposeful. Avoid cycles, disconnected clones and a component per decorative wrapper.
3. In the main component add a native Slot via the Add panel, give it a specific name and check its generated property. Populate an instance from the Components panel with suitable components. Use properties for simple text. Never treat a Div named “Slot” as a real slot.
4. Pass through only the properties an editor needs. Test distinct values in two instances, changing one title and link without affecting its sibling. Check empty slots, removal, insertion, ordering, long content and mobile layout. Verify that shared edits propagate in an authorized test copy or inspect existing links read-only.
5. Never delete an occupied slot as cleanup. Its contents across instances may be removed. Inventory and preserve all values, get explicit approval and establish a recovery path first. Do not detach instances to bypass restrictions.
6. If the connector lacks a native slot or property operation, record the exact manual action, parent, child, binding and verification. Leave that item pending. Do not substitute fake attributes, injected HTML or unlinked copies.
