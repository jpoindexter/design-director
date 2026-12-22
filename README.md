# Design Director

A Codex skill for designing an interface, inspecting the render and fixing what gets in the user's way. For a substantial redesign, it compares three layouts with the same task and data. For a small fix, it keeps the existing design and checks the affected area.

[Install](#install-in-codex) · [Try the demos](#try-the-demos) · [Browse 134 design checks](#pick-a-design-check) · [Read the skill](SKILL.md)

## Can you spot the €20 mistake?

An agent updates the washing instructions for a jacket. The new wording is correct. The proposed price also changes from €128 to €148, against the owner's instructions. Which layout would help you catch that before saving?

![Three ways to review the same proposal, organized by activity, comparison and preview](examples/approval/board.png)

Activity helps you trace who proposed the edit. Preview helps you proofread the listing. **Comparison** puts both prices on the same line. Even then, the first render left the reviewer to find the difference.

| Before | After |
| --- | --- |
| [![Unmarked price change and a generic message](examples/approval/before.png)](examples/approval/before.png) | [![The price row is flagged and the safe action says Keep €128](examples/approval/after.png)](examples/approval/after.png) |
| The message says one change needs a decision. | The message names the €20 discrepancy. The action directly below keeps the original price. |

[Read the design decision](references/comparison.md) · [Inspect the phone layout](examples/approval/small.png) · [Check the saved draft against the live record](examples/approval/saved.png)

## Install in Codex

Clone the entire repository into an unused skill directory. The instructions use the examples and references beside them.

```sh
skills="${CODEX_HOME:-$HOME/.codex}/skills"
mkdir -p "$skills"
git clone https://github.com/jpoindexter/design-director.git "$skills/design-director"
```

Start a fresh Codex session in your project and try one of these prompts.

**Design a new screen**

```text
$design-director Design a review screen for a proposed file change. Compare three
layouts using the same change. Build the strongest one with our components.
Show the desktop and phone renders and test revision, approval and cancellation.
```

**Improve an existing flow**

```text
$design-director Improve this filter panel. Preserve keyboard focus, prove that
Cancel keeps my selections and show matched screenshots before and after.
```

**Review only**

```text
$design-director Audit this screenshot for hierarchy and grouping. Give me the
three most consequential corrections. Do not edit files. Flag anything that
needs an interactive test.
```

To update a direct clone, run `git -C "${CODEX_HOME:-$HOME/.codex}/skills/design-director" pull --ff-only`.

## Try the demos

Open the HTML files in a browser from your local clone or [download the ZIP](https://github.com/jpoindexter/design-director/archive/refs/heads/main.zip) and unzip it first. GitHub displays the source. Both examples work offline, use fictional data and reset on reload. No model or account is required.

### Selvedge · review an agent's work

Open [examples/approval/index.html](examples/approval/index.html). Switch between [Activity](examples/approval/timeline.png), [Comparison](examples/approval/after.png) and [Preview](examples/approval/form.png). Try saving with the price unresolved. Choose **Keep €128**, save the draft, inspect the local records and undo. The live listing should stay unchanged.

### Tide Press · choose a layout for the task

![Tide Press collection showing six original illustrated coastal prints](examples/collection.png)

Open [examples/index.html](examples/index.html). Find Cape Alder by its artwork, switch to [Editions](examples/editions.png) to compare print runs, then open the [Proof desk](examples/proof.png). Compare the [proposed revision](examples/revision.png) with the studio note. Try lighter ink, then restore the dark treeline before approving. Try undo and reset.

[Read the illustrated critique](references/library.md) · [See the initial layout](examples/before.png) · [Inspect the narrow version](examples/narrow.png)

## What the skill asks for

| Stage | Evidence |
| --- | --- |
| Art direction | A user decision, a costly mistake and a specific lesson from each reference |
| Exploration | Three different structures compared at the same size, with reasons for the choice |
| Composition | Intended reading order, alignment, spacing, type and color roles |
| Implementation | Realistic content, a working primary action, failure handling and recovery |
| Critique | The actual render at full and constrained sizes, including the riskiest state |
| Refinement | The same view after a correction and a check that a neighboring action still works |
| Acceptance | A [review record](references/review.md) separating observed results, failures and untested claims |

For reference-heavy work, the [demo review guide](references/demo-review.md) explains how to compare stills, motion and intermediate states. A screenshot can support a visual judgment. Claims about interaction require exercising the interface.

## Pick a design check

These are 134 prompts for inspecting a real interface. Choose the ones that fit the task.

| Guide | Checks | Example question |
| --- | ---: | --- |
| [Composition](references/composition.md) | 49 | What attracts attention before the decision that matters? |
| [Interaction patterns](references/patterns.md) | 41 | Which selections survive a failed action or a return trip? |
| [Agent workspaces](references/agents.md) | 44 | Can the reviewer distinguish the original proposal, their correction and the live result? |

The [source notes](references/sources.md) document editions, coverage and limitations. The exercises and illustrations are original. Source books and OCR output are excluded.

## Optional companions

Use [`$use`](https://github.com/jpoindexter/use-skill) for a broad skill search or [`$usedesign`](https://github.com/jpoindexter/usedesign) for design-specific routing. Both can select the installed director. You can also invoke it directly.

The [Taste and anti-slop guide](references/taste.md) explains how to pair a surface-specific [Taste Skill](https://github.com/Leonxlnx/taste-skill) with a critique and includes an optional browser check. The core workflow and examples stand alone.

## Run the browser checks

From a Node.js project with Playwright and its Chromium browser installed, run the following commands. For a fresh test directory, first run `npm init -y`, `npm install --save-dev playwright` and `npx playwright install chromium`.

```sh
director="${CODEX_HOME:-$HOME/.codex}/skills/design-director"
node "$director/scripts/test.cjs"
node "$director/scripts/approval.cjs"
```

The [Tide Press test](scripts/test.cjs) exercises filtering, sorting, proof changes, approval and undo at four widths. The [Selvedge test](scripts/approval.cjs) exercises all three layouts, blocked saves, correction, history and reversal at five widths. These checks cover the sample workflows. Visual review and user research remain separate.
