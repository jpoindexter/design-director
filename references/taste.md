# Taste and anti-slop review

Start with the decision this surface supports. Use one Taste specialist for direction and the anti-slop review for critique. If one is absent, apply the corresponding exercise here. Keep the project's product identity, permissions, native behavior and accessibility requirements. Skip extra dispatchers and duplicated copies of a skill.

## Select the surface

Resolve the actual skill path through the enabled inventory. Prefer the installed Codex name shown below. If only a standalone copy exists, use its unprefixed command. Use the root Taste workflow for a new website or an explicit Taste request. For existing tools go directly to the applicable specialist.

| Task | Primary guide | What must change in the design |
|---|---|---|
| Editor, agent workspace, queue, settings | `taste-skill:taste-style-workspace` | Start on the active object. Keep selection, draft, scope and recovery legible. Test returning from an inspector, a rejected save and the last filtered item. |
| Approval, scheduling, reconciliation, monitoring | `taste-skill:taste-style-operations` | Identify what changes and what stays fixed. Show conflicts before action. Preserve evidence through refresh. Check a delayed result, a rapid second action and the affected totals. |
| Public site, portfolio or product marketing | `taste-skill:design-taste-frontend` | Choose one real subject, one verifiable promise and one next step. Show the actual product in use. Compare a compact viewport with desktop. Website section counts and starter styling stay on the website. |
| Browsing work or comparing a catalogue | `taste-skill:taste-style-index` | Lead with what identifies the work. Offer a path by name and restore the active item, filter, focus and scroll after detail. |
| A chart or rate drives the choice | `taste-skill:taste-data-picture` | State the relationship first. Place units, time span, denominator and exclusions near it. If one number answers the question, use text. |
| Wording or microcopy is the weak point | `taste-skill:taste-copywriting` | Replace hype and vague buttons with object, verb and consequence. Read the status alone. Preserve qualifications, monetary terms and whether anything left the device. |

For a public page with an established identity, preserve it. For an existing desktop app use the shared controls, icons, type and tokens. A security boundary, an accessible name or a meaningful status must survive simplification. Change an icon when its meaning or use fails, never solely because an icon family is on a style checklist.

## Make direction visible

1. Hide the logo and read the first screen. Name one visible decision specific to this workflow. A real before/after record, a meaningful timeline or an annotated artifact can carry the identity. If the same arrangement fits an unrelated business after swapping nouns, restructure around the work.
2. Use Taste's selector for new web layouts when available. Run it in a scratch directory with public, non-sensitive brief facts. For a tool choose `dashboard`. Reserve `software` for the marketing site. Read the selected guide. Treat generated frames as sketches. Populate all alternatives with the same realistic content before choosing.
3. At thumbnail size, predict which object commands attention. At reading size, inspect the least legible important detail. Remove a decorative treatment and compare the same view. Keep it only when it aids recognition, grouping, feedback or the brief's visual identity.

## Critique twice

Load `anti-slop-design-law` and its own `references/slop.md` before composing and revisit it with the render open. Use the symptoms below even if that skill is unavailable.

| Symptom | Correction | Evidence to inspect |
|---|---|---|
| Dashboard starts with generic metrics, badge and welcome copy | Lead with the unresolved work and evidence. Keep metrics that change the decision. | Can the user identify the active item and next step without scrolling past a promotional header? |
| Every group has a card, border, icon tile and accent | Strip one layer. Try shared alignment and spacing. Restore a boundary if ownership becomes ambiguous. | Trace the longest row to its action. Inspect the empty state too. |
| Both buttons compete, or the inactive action looks strongest | Let the current safe action lead. Preserve the exit and explain prerequisites. | Compare blocked, ready and saved states. On high-stakes choices avoid steering consent. |
| Proof is a fake window, decorative chart or invented result | Show a real working fragment or labeled fixture. Separate measured outcomes from illustrative numbers. | Operate the control and check the affected object independently. |
| The screenshot looks clean but the interaction fails | Check revealed content, focus, clipping, motion, contrast and duplicate activation. | Open a disclosure near the viewport edge. Verify that the result becomes visible and the trigger stays reachable. |

## Run the optional browser check

Use the installed [Taste Skill](https://github.com/Leonxlnx/taste-skill) scripts for trusted local HTML. Use an isolated copy without private data. Use the project's own checks for native screens. A browser screenshot cannot validate native behavior. Never submit live forms or perform external actions as part of this test.

For the supplied fixture, set `TASTE` to the directory containing the enabled root Taste SKILL.md and `DIRECTOR` to this skill's directory. The current Taste check uses Node 22+ and a supported Chromium browser.

```sh
work=$(mktemp -d)
cp -R "$DIRECTOR/examples/approval" "$work/demo"
cd "$work"
node "$TASTE/scripts/look.mjs" demo/index.html --kind dashboard --task "$DIRECTOR/scripts/taste-approval.json"
```

Open `.taste-skill/look/overview.jpg`, the smallest viewport and `story.jpg`. Record the weakest frame and the corrected result. The supplied task is specific to Selvedge. Write selectors and observable outcomes for the actual product when testing another screen.

**Why the check matters.** In the [review desk](../examples/approval/index.html), the saved values existed in the document but initially opened below the phone viewport. Revealing the disclosure now scrolls only as far as needed. The task checks both live and draft values and then undoes the save. An automated pass establishes these interactions only. Use visual judgment to assess composition.
