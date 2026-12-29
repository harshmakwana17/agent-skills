# Short working templates

Use only relevant sections. Replace examples with actual evidence. Keep one record per shared pattern and list instance differences.

## 1. First question

“Source aur target page confirm kar do. Sirf homepage convert karna hai ya linked pages bhi? Existing Navbar aur Footer ko as-is rakhna hai?”

## 2. Asset handoff

“Please upload the missing images to Webflow Assets and add the licensed fonts in Site settings. Keep the filenames and weights below. Once done, reply ‘uploaded’ and mention any renamed files. No need to resend the files here.”

| Missing file | Used by | Type, weight or ratio | Target name | Verified |
| --- | --- | --- | --- | --- |
| Hero image | Home hero | Original crop | Source filename | Pending |

## 3. Source mapping

Record a row per pattern. Source selector → semantic element → Navigator path → classes and variables → inherited breakpoint changes → links and CMS → animation hook → differences.

## 4. Component contract

Name / main definition / shared structure / authorized consumers / per-instance props and defaults / variants / named slots and intended children / empty state / CMS fields / keyboard behavior / propagation check.

## 5. Responsive scale

Design token / target root / width A and size A / width B and size B / constant, step or fluid / native value / expected midpoint / actual midpoint / zoom result.

## 6. Motion and exceptions

Trigger → affected instance → target → property owner → timing and easing → replay or reverse → reduced motion → native capability checked → smallest exception and location → dependency → removal steps.

## 7. Handoff

- Verified site, page and environment. State whether anything was published.
- Native build completed. List components, editable props and slots.
- Source parity by viewport, measured mismatches and evidence.
- Exceptions, remaining uploads and manual Designer steps.
- Tests with actual results, limitations and the next action.

## 8. Carousel implementation record

Page and section / source engine and version / requested engine and approval / native DOM chain / static or CMS / instance-local controls / module and stylesheet ownership / responsive settings and spacing token / minimum items and fallback / motion owner / keyboard and pause controls / initialization, refresh and teardown / verification evidence. Record each carousel separately, including synced galleries.

## 9. Style Guide coverage before page work

Record the target guide page and active modes. Use one row per shared property or state. Replace the illustrations below with observed values.

| Source pattern | Property | Guide class or token | Scope | Decision | Verification |
| --- | --- | --- | --- | --- | --- |
| Primary heading | Size and tracking | heading-style-h1 | Shared typography | Reuse or update | Compare source and guide at each width |
| Primary CTA | Padding and radius | button | Base | Check consumers | Inspect linked button instances |
| Secondary CTA | Hover foreground | button is-secondary | Variant only | Update combo | Verify primary remains unchanged |

Record missing guide items, remaining blockers and whether section construction can start.
