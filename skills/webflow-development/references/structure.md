# Native Webflow and Client-First

Follow Finsweet's current structure and class conventions for new work. On existing sites inspect the actual Style Guide before adding classes. When a naming migration would break hooks or shared styles, map it and ask before renaming.

## Style Guide first

Before any page section, populate and verify the existing Style Guide page with native specimens and actual shared classes. For an authorized new system, establish a Style Guide page with the site's approved typography, heading tags and visual utilities, text styles, links, buttons and states, inputs, rich text, colors, spacing, containers, grids and repeatable components. Verify basic, focus, hover, disabled and error states where supported. Protect existing public navigation and indexing settings. Avoid publishing a working style guide by accident.

- Start with native variable collections and semantic aliases for color, type, spacing, radius, content widths and motion values where supported. Prefer an existing token only when its design purpose matches. Reuse real spacing values from the design. Verify that variable modes and inherited breakpoints resolve correctly.
- Use global utilities such as `padding-global`, `container-large`, `padding-section-medium`, `heading-style-h2` and `text-size-large` when they have a shared purpose. Use a base plus an `is-` modifier for local variants, e.g. `button is-secondary`. Inspect class order before changing a combo.
- Group custom classes by purpose with an underscore and hyphenate multiword identifiers, e.g. `section_home-hero`, `home-hero_content`, `service-card_title`. Library classes such as `swiper`, `swiper-wrapper`, `swiper-slide` and `splide__track` are integration contracts. Keep them literal. Place script hooks on data attributes where possible.
- Use shared utilities for shared visual rules and native components for shared structure. Avoid duplicated numbered classes, page-specific styling on global utilities and arbitrary wrappers. Name key Navigator nodes for editors.

## Navigator example for a new page

```text
Body
  page-wrapper                       Div Block
    Navbar                           shared component
    main-wrapper                     Div Block tagged main
      section_home-hero              Section
        padding-global               Div Block
          container-large            Div Block
            padding-section-large    Div Block
              home-hero_component    Grid or flex Div Block
                home-hero_content
                  heading-style-h1   Heading H1
                  text-size-large    Paragraph
                  Button             component instance
                home-hero_media
                  home-hero_image    Image
    Footer                           shared component
```

Adapt wrappers to the source. Combine spacing responsibilities where supported and appropriate. For full-bleed art, keep the background on the section and constrain only its inner content. Check sticky parents before adding overflow or transforms. Keep one main landmark and logical heading order. Choose heading level by document structure and control appearance separately.

## Element mapping

| Source intent | Webflow choice | Preserve |
| --- | --- | --- |
| Document regions | Section, Navbar, semantic Div Blocks | Landmarks, reading order, skip links and anchors |
| Layout | Div Blocks with native Grid, flex and positioning | Gaps, alignment, track ratios, minimum widths, stacking contexts |
| Text and editorial content | Heading, Paragraph, Text Block, spans, Rich Text | Inline emphasis, selectable copy, line breaks and responsive wrapping |
| Destination | Text Link, Link Block or Button link | Real URL and focus state, avoid nested links |
| Action | Appropriate native control or Designer-editable semantic button where supported | Keyboard activation, accessible name, expanded state and focus |
| Media | Image, native background or suitable media element | Intrinsic aspect, focal point, crop and text alternative |
| Navigation and disclosure | Navbar, Dropdown, Tabs or appropriate native elements | Open/close logic, Escape, focus, touch and keyboard |
| Lead capture | Form Block and native fields | Labels, validation, errors, consent, success and approved destination |
| Repeated records | Collection List and template page | CMS fields, fallback values, sorting and empty state |

Do not implement an entire page or section in an Embed, iframe, flattened screenshot, canvas or script-generated DOM. If a native widget imposes a conflicting hierarchy, use smaller editable native elements and document the mapping before adding code.

## CMS

Plan collections and field types before creating them. Map slug, required/optional fields, references, images and alt sources, rich text, SEO, sorting and filtering. Preview long, empty and missing optional values. Preserve references and stable URLs. Bind each item once and let the Collection List repeat it. Verify that component properties can bind the desired dynamic field in this context. If not, retain editable native bound elements and note the limitation. Never hard-code records to imitate a working CMS.
