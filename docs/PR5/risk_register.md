One table with these columns: ID, Risk (CTC), Category, P, Impact, Cost (days), Exposure, Response, Trigger, Owner, Status. Sorted by exposure, with a CUTOFF row.


# PR5 Risk Register

**Team Number:** [Team Number]  
**Feature:** Working Chore Dashboard

## Risk Register

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure (days) | Response | Trigger | Owner | Status |
|---|---|---|---:|---|---:|---:|---|---|---|---|
| R8 | Given that [condition], then there is concern that [consequence]. | Technical | 0.0 | [1-4] | 0 | 0.0 | [Response] | [Trigger] | [Name] | Open |
| R7 | Given that roommates are human and are thus prone to miss-interpreting instructions, then there is concern that chores might not be completed as desired or as expected by the creator. | Project | 0.3 | 3 | 2 | 0.6 | implement a templet of sorts to help roommates creating the chore to be more detailed | Instructions weren't clear for a chore | [Name] | Open |
| R6 | Given that [condition], then there is concern that [consequence]. | Technical | 0.0 | [1-4] | 0 | 0.0 | [Response] | [Trigger] | [Name] | Open |
| R5 | Given that [condition], then there is concern that [consequence]. | Technical | 0.0 | [1-4] | 0 | 0.0 | [Response] | [Trigger] | [Name] | Open |

---

### CUTOFF

Risks above this line are the highest-priority risks and require a complete RMMM plan.

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure (days) | Response | Trigger | Owner | Status |
|---|---|---|---:|---|---:|---:|---|---|---|---|
| R4 | Given that [condition], then there is concern that [consequence]. | Business | 0.0 | [1-4] | 0 | 0.0 | N/A | N/A | N/A | Open |
| R3 | Given that [condition], then there is concern that [consequence]. | Business | 0.0 | [1-4] | 0 | 0.0 | N/A | N/A | N/A | Open |
| R2 | Given that [condition], then there is concern that [consequence]. | Business | 0.0 | [1-4] | 0 | 0.0 | N/A | N/A | N/A | Open |
| R1 | Given that roommates don't find that the dashboard doesn't have enough functionality for their needs, then there is concern that they might not use our product. | Business | .6 | 2 | 14 | 8.4 | Put out surveys to see what features are needed by roommates and what aren't | Roommates no longer using the service | [Name] | Open |

---

## Risk Rating Guide

**Probability (P):**
- 0.1 = Very unlikely
- 0.3 = Unlikely
- 0.5 = 50/50 chance
- 0.7 = Likely
- 0.9 = Very likely

**Impact:**
- 1 = Catastrophic
- 2 = Critical
- 3 = Marginal
- 4 = Negligible

**Exposure Formula:**

Exposure = Probability × Cost (days)

**Response Options:**
- Avoid
- Transfer
- Mitigate
- Accept
- Escalate

**Status Options:**
- Open
- Watching
- Closed
- Became an issue

**Instructions:**
1. Add every team member's risks to this table.
2. Sort all risks from highest to lowest exposure.
3. Draw the cutoff line under the top 3–5 risks.
4. Assign one named owner to every risk above the cutoff.
5. Make sure every risk above the cutoff has a response and trigger.

## AI Disclosure
Use Chat GPT to create this templet.
