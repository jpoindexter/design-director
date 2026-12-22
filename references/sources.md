# Coverage and attribution

Physical page numbers count the PDF cover as page one. These notes describe the four supplied files. The checks are original practical interpretations, not a publisher's checklist or a claim that the books prescribe these exact tests.

| Source | Pages | Extraction and scope |
|---|---:|---|
| Adham Dannaway, Practical UI, second edition | 373 | All eight teaching chapters, including the worked interface corrections. 49 checks in [Composition](composition.md). |
| Vitaly Friedman, Smart Interface Design Patterns, January 2022 | 154 | 15 topic groups. Pages 2–3 add user frustrations and positive experiences. |
| Vitaly Friedman, Smart Interface Design Patterns, April 2020 | 152 | Paired with 2022 by section and content. Together they inform 36 topic checks and five cross-source exercises in [Patterns](patterns.md). |
| Louise Macfadyen, Designing AI Interfaces | 209 | Six chapters, including planning, intervention and control. 44 checks in [Agent workspaces](agents.md). Pages 14, 20, 48 and 198 rendered entirely white. |

## Method

1. Started with Practical UI. Extracted embedded text in page order, then extracted spatially sorted text blocks separately across all 888 physical pages. Both passes use the same PDF text layer. Image-only pages need separate processing.
2. Ran local Apple Vision recognition across all 306 checklist pages, including 136 without embedded text. Reviewed selected visual examples across the books. Used Unlimited OCR in two targeted batches, 20 pages overall. These are spot checks, not 888 pages of model OCR. All completed without a reported token cutoff.
3. Aligned 2020 pages 2–152 to 2022 pages 4–154. Normalized text matched on 147 of those 151 page pairs, including pairs with no text. Four differing pairs involved privacy content, typography or contact material. Text matches do not establish identical illustrations. Reconciled repeated questions and summary advice into shared decisions. No claim is made about a 2025 edition.
4. Reviewed the section map against operational choices. The second targeted batch added an explicit timing-authority check. Kept only distinctions that change a control, decision or observable test. The five combined workflows and Tide Press reference screens are original synthesis. There is no separate chapter on search, sorting, onboarding or settings in the supplied checklists.

## Initial Unlimited OCR sample pages

| Source | First batch | Second batch |
|---|---|---|
| Practical UI | 57, 156, 261 | 187, 215, 308, 365 |
| Checklists 2022 | 8, 11 | 46, 65 |
| Checklists 2020 | 6, 10 | 94, 149 |
| Designing AI Interfaces | 128, 183 | 179, 190, 195 |

The original exercises prioritize decisions that can be observed on a rendered screen. Extraction coverage does not demonstrate that every illustration was interpreted, that every test applies to every app, or that a user study has validated these designs.

## Deeper extraction

Rechecked each source hash against the initial audit. Re-extracted the embedded text of all 888 physical pages and compared it to the original page index. Reused the initial Vision results on checklist images and checked the four solid white pages again. Ran two more local Unlimited OCR batches on 39 previously unsampled pages, beginning with Practical UI each time. All returned nonempty output and successful status. This brings targeted model coverage to 59 distinct pages.

| Source | Third batch | Fourth batch |
|---|---|---|
| Practical UI | 171, 177, 183, 185, 197, 210, 226, 320 | 168, 181, 198, 202, 224, 315, 323, 367 |
| Checklists 2022 | 25, 26, 63, 64 | 27, 36, 93, 104 |
| Checklists 2020 | 43, 81, 91 | 14, 52, 102 |
| Designing AI Interfaces | 56, 119, 141, 176 | 73, 121, 153, 186, 193 |

The new material adds eight composition checks, ten interaction checks and eight agent checks. Parallel edition references use the same section in each PDF. The case study, error fixture, regression checks and design decisions are original applications. Repeated pages or repeated recommendations do not count as additional checks.
