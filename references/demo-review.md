# Reference-led design and demo review

Adapted from Leon Lin’s [How I prompt AI to build good looking demos](https://x.com/LexnLin/status/2116662591363690999), October 31, 2026. Page numbers refer to the supplied screenshot. These are practical applications to interfaces and visual demos. The author’s production estimates and scores are anecdotes.

## What to take from each section

| Section and PDF pages | Decision | Evidence to keep |
|---|---|---|
| 1 · p. 1 | Keep the brief short. Give each reference a job. Lin describes 9–12 images for large demos. Choose only enough to remove ambiguity. | A list pairing each reference with a visible feature and a reason to exclude something else. |
| 2 · pp. 1–2 | Establish the target before building. Decide whether you need the same geometry or the same atmosphere. For an existing app, prefer its best real screen. | Original target and candidate side by side at the same scale. Identify the biggest difference the candidate alone concealed. |
| 3 · pp. 2–3 | Use real product states for workflows. For motion, inspect the reference across time. | Trigger, start frame, changing object, midpoint, end frame, duration and what to do with reduced motion. |
| 4 · p. 3 | Translate ambition into an observable criterion. Record disagreement with a user’s assessment by the specific feature they noticed. | A testable boundary such as both prices remaining visible in the selected row at 390 px. Treat subjective scores as opinions. |
| 5 · p. 3 | Choose effort by cost of a miss. Spend the first iteration testing the riskiest composition. | A stopping condition and any agreed resource limit. A time estimate is never a mandate to consume it. |
| 6 · pp. 3–4 | Split visual work at places where a good overview can hide a poor detail. | One wide view, one working-distance view, one close inspection and a finding for each material defect. |
| 7 · p. 4 | Test representative stills before a costly render. Check a short motion preview when timing affects the decision. | Opening, hardest transition and final state. Respect any requested approval point before export. |
| 8 · p. 4 | Reduce bias by withholding the builder’s rationale until after the first critique. | Give an authorized reviewer the user task, target and unlabeled candidate. Ask what they notice first, what looks wrong and what they would do next. Label a solo review as such. |
| 9 · p. 5 | Decide whether an asset demonstrates the engineering or simply serves the result. | Identify generated, supplied and licensed assets. Check usage rights, credit and fit. Keep real product evidence accurate. |
| 10 · p. 5 | Name a few likely clichés for this surface and the concrete replacements. | Replace a decorative counter with an actual count, a glow with a visible state or an empty chart with a relevant example. Keep conventions that aid recognition. |
| 11 · pp. 5–6 | Locate feedback precisely. If a concern is vague, first describe what is visibly happening in neutral language. | Name the region or timecode, observed mismatch, change, protected neighbor and retest. |

## Prompt for an app screen

> Improve [screen] so [person] can [decision] without [costly mistake]. Use [reference A] for density and [reference B] for how evidence sits beside the action. Keep [existing controls and platform constraints]. Use the same data and viewport for every direction. Render the normal state and [hard case]. Show the reference beside the result. Identify the most consequential mismatch, fix it, and repeat the same interaction. Report the visible change and the behavior you protected.

## One worked correction

A weak request is “Make the review page feel more polished.” A useful request is “At 390 px, after opening the saved record, I can see the heading but the values fall below the viewport. Keep the trigger and both prices visible together where space allows. Preserve the current selection and keyboard focus. Repeat after Undo.”

A still image can demonstrate the missing values. Run the interaction to confirm that the original live price remains unchanged. If testing motion, capture the transition as well. A stable final frame can hide a jump midway.

## Scope

Use the reference techniques for ordinary interface work. Lin's [Cook project](https://github.com/Leonxlnx/cook) describes a separate, intensive production loop. An example in an article does not authorize spending credits, starting agents, installing tools, downloading assets or launching a long render. Use only permissions and budgets established by the actual user request.
