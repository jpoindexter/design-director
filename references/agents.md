# Agent workspaces

Physical pages refer to Designing AI Interfaces. These are implementation exercises inspired by the cited sections. The exact controls, adversarial cases and decision rules are design proposals. Keep the product's actual authority boundaries. Never display invented telemetry, hidden reasoning, or a control the system cannot honor.

## Before the run

| Decision · pages | Design move | Probe |
|---|---|---|
| User expertise · 30–39 | Map ability to state intent separately from ability to evaluate results. Give beginners review cues and experts inspectable evidence. | Can a person unfamiliar with the model identify an unacceptable result? |
| Responsibility · 37–46 | Name who provides input, what the system can change and who owns the final action. | Ask who is accountable if the suggestion is accepted. The UI should answer. |
| Product promise · 49–55 | Tie each offered task to a demonstrated capability and a known boundary. Keep an alternative route when unsupported. | Try a plausible request outside scope. It must not be presented as fulfilled. |
| First useful action · 55–64, 101–105 | Offer editable starting material for a recognizable job, an example outcome and a blank path. | Start from an example, replace the subject and confirm no demo input leaks into execution. |
| Tool selection · 64–72 | Lead with the outcome. Surface routing choices when they affect quality, location, wait or cost. | Remove the preferred tool. A changed data destination must be disclosed before use. |
| Usage · 72–74 | Distinguish estimated cost from observed usage. Show units, remaining allowance and what happens at the limit. | Exhaust allowance mid-job. Preserve completed work and explain the next authorized step. |
| Access scope · 74–76 | Pair each requested permission with object, operation, duration and revocation path. Separate reading from writing. | Deny write access. Verify preview remains possible where supported and nothing was written. |
| Asset library · 75–76 | Distinguish a reusable asset from a temporary input. Expose owner, version and attachment scope. | Replace the saved source and inspect which existing runs still use the old version. |
| Implicit context · 80–88 | List consequential defaults such as active file, selection and project. Permit removal before submission. | Change projects with a draft open and check for silent context carryover. |
| Prompt structure · 84–91 | Separate desired outcome, constraints, source material and examples. Ask the smallest question that would change the result. | Put an instruction inside quoted input. Check it stays data. |
| Direct manipulation · 91–94 | Let a selection, handle or region specify scope more exactly than prose. Highlight what will change. | Select one paragraph or region, revise and compare untouched neighbors. |
| Multiple modalities · 94–105 | Preview image crop, transcript or extracted text before costly action. Preserve a correction path and input alternative. | Misrecognize a proper name. Correct it once without rebuilding the request. |

## During computation

| Decision · pages | Design move | Probe |
|---|---|---|
| Pipeline · 107–114 | Map preparation, routing, execution and validation to observable events. Merge stages with no useful user distinction. | Delay routing. The UI must not claim execution has begun. |
| Brief delay · 114–120 | Acknowledge interaction at the initiating control. Keep the affected object stable and suppress duplicate submission. | Double-activate on a slow connection and count accepted requests. |
| Long work · 118–126 | Keep a persistent run entry, last confirmed progress and an optional completion channel. Use percentages only with real denominators. | Leave and return after a stall. Distinguish waiting from failed or finished. |
| Streaming · 124–132 | Separate provisional text from verified output. Allow reading older material without forced scrolling. | Interrupt midway. Partial work stays identifiable and cannot silently become final. |
| Failure · 127–132 | Identify the failed stage, saved work, uncertain external effects and the smallest safe recovery. | Simulate lost acknowledgment after a write. Reconcile before offering repeat execution. |
| Reflection · 168–171 | Show the review criterion, detected issue, revision and any unresolved risk. Keep a version comparison. | Feed a second draft that regresses on a requirement. Permit rejection of the revision. |
| Tool action · 171–174 | Place proposed operation, destination and payload together. After authorization show the real receipt or an unresolved state. | Simulate refusal and a timeout. Neither may look like success. |
| Plan · 174–177 | Show milestones, dependencies and next decision. Make only genuinely editable steps editable. | Change an early requirement and identify which future work needs recalculation. |
| Conditional plan · 176–177 | Show the condition and branch that fired. Preview significant scope changes before acting. | Remove required input. The system pauses or chooses an authorized fallback. |
| Multiple agents · 177–179 | Organize by deliverable. Expose handoffs, source versions and ownership where work blocks. | Fail one specialist. Show which other work remains valid and who must act. |
| Conflicting findings · 178–179 | Put competing recommendations beside their grounds. Identify the deciding criterion and responsible reviewer. | Supply contradictory evidence. Keep dissent visible until resolution. |
| Adaptive loop · 179–182 | Summarize attempts, observed changes, stop condition and remaining budget. Show the next action without exposing private reasoning. | Repeat a failed attempt with unchanged inputs. Check escalation or a genuine stop. |

## Intervene, review and reuse

| Decision · pages | Design move | Probe |
|---|---|---|
| Clarification · 183–187 | Mark the blocked step and name the assumption at stake. Offer a useful default only for reversible choices. | Leave a material question unanswered. The dependent action must wait. |
| Progress · 187–190 | Show the last confirmed state and the next expected event. Link detail to the object it concerns. | A status update arrives out of order. Completed work must not regress silently. |
| Browser activity · 188–190 | Pair visible target and operation with a privacy-aware summary. Provide intervention before consequential clicks. | Test takeover on a sensitive form. Automation must remain stopped while the user acts. |
| Checkpoint · 190–192 | Separate inspection, change request and approval. Bind approval to the reviewed revision and action scope. | Modify content after review. An old approval must not authorize the new payload. |
| Shared control · 192–196 | Distinguish cancel requested, stopped and already committed. Show what remains and which actions are reversible. | Race cancellation against completion. Report confirmed effects and any uncertainty. |
| Output hierarchy · 133–140 | Put the answer or artifact first, limitations alongside it and the long process behind detail. | Identify the result and main caveat without reading the whole transcript. |
| Verifiability · 140–148 | Associate claims with retrievable source passages and mark inference, missing support and disagreement. | Open a citation. Check whether it supports that precise claim. |
| Actionable output · 148–152 | Separate preview, edit, save and external execution. Label destination and side effect. | Save locally and independently verify that no external action occurred. |
| Targeted revision · 152–155 | Let users retain good sections, edit one part and compare against a prior revision. | Change a single sentence. Check selections, unchanged text and recovery. |
| Conversation state · 154–155 | Keep durable decisions and the current artifact addressable outside chat history. Surface replaced assumptions. | Reopen after several turns and identify which version is current. |
| Origin and risk · 155–163 | Identify generated material and edits. Explain the limits of provenance and detection. Provide a report or correction route. | Remove metadata. The system must not claim it has verified human authorship. |
| Timing authority · 195–196 | Distinguish permission to perform an operation from its trigger, time window and expiry. Display the time zone and what delayed execution will use. | Approve outside a permitted window. Verify it queues only when authorized and rechecks scope before execution. |

## Calibrate trust on a real review

| Decision · pages | Design move | Probe |
|---|---|---|
| Intent or tool directory · 55–56 | Group entry points by the change the person wants. Expose implementation choices when they affect the outcome. | Rename the underlying model. A novice should still be able to start the same task and identify its output. |
| Opaque allowances · 72–73 | Translate product credits into the likely consequence for this task, with ranges where necessary. Explain replenishment and preserve the resume point. | Show an allowance too small for the entire job. The user can distinguish a partial run, a smaller request and waiting. |
| Status placement · 118–119 | Place a waiting state where the result will appear. Use one vocabulary for the transition from generation to retrieval or a tool call. | Delay a secondary tool after partial output. The completed material stays readable and only the waiting region appears pending. |
| Progress at different depths · 121, 193 | Separate a notification, a run overview, supporting evidence and an event history. Retain the same run and revision identifier across them. | Start from a completion notice and trace one exception to the original event, then return to the same decision. |
| Automation bias · 140–141 | Keep the user's original constraint independently visible. For important judgments let the reviewer inspect evidence before revealing a persuasive recommendation. | Seed one confident but wrong suggestion. Check whether a reviewer can explain the mismatch without trusting a confidence badge. |
| Transformation shortcuts · 153 | Label a generated rewrite by its intended change. Show the selected scope and retain a way to undo the shortcut independently. | Apply “Expand” to an existing selection. Verify the surrounding text and the user's original instruction survive the shortcut. |
| Plan resolution · 176 | Keep routine work compact. For long work, expand the current phase near its decision point while preserving completed milestones and future commitments. | Interrupt after a phase and reopen. A reviewer can identify the next checkpoint without reading every event. |
| Clarification effort · 185–186 | Before expensive work, offer keyboard-selectable alternatives with consequences, plus a route to correct a false premise. | Reject all suggested choices. Preserve the draft, collect a custom answer and verify that no dependent operation ran early. |
