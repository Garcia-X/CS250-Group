One table with these columns: ID, Risk (CTC), Category, P, Impact, Cost (days), Exposure, Response, Trigger, Owner, Status. Sorted by exposure, with a CUTOFF row.


# PR5 Risk Register

**Team Number:** 11  
**Feature:** Working Chore Dashboard

## Risk Register

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure (days) | Response | Trigger | Owner | Status |
|---|---|---|---:|---|---:|---:|---|---|---|---|
| R1 | Given that roommates don't find that the dashboard doesn't have enough functionality for their needs, then there is concern that they might not use our product. | Business | .6 | 2 | 14 | 8.4 | Mitigate | Roommates no longer using the service | Akshaya P | Watching |
| R2 | Given that other apps already offer chore management features, then there is concern that users may prefer those apps because they offer more features. | Business |  0.9 | 4 | 5 | 4.5 | Accept | The team starts considering adding more features outside agree scope.| Raquel Ramos | whatching |
| R3 | Given that the Roommate Chore Manager project was inherited from the previous team and some features are not implemented fully, then there is concern that the new added feature will require additional changes to existing code and delay development. | Technical | 0.6 | 2 | 3 | 1.8 | Mitigate | Project fails to run | Katie | Became an issue |
| R4  |Given that the dashboard, creating, deleting and marking chores as complete depend on each other, then there is concern that delays in one task could prevent other team members from completing their work and make it difficult to finish everything on time. | Project | 0.5 | 2 | 3 | 1.5 | Mitigate | A task takes longer than expected or blocks another task. | Raquel Ramos | closed |

---

### CUTOFF

Risks above this line are the highest-priority risks and require a complete RMMM plan.

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure (days) | Response | Trigger | Owner | Status |
|---|---|---|---:|---|---:|---:|---|---|---|---|
| R5 | Given that it's difficult to write tests, then there is concern that we attempt all of them at the end of the sprint. | Project | 0.4 | 2 | 3 | 1.2 | Accept | During developement, lines that previously functioned fail and we have no idea why | Oliver | Closed |
| R6 | Given that all team members are developing different parts of the project at the same time, then there is concern that the different changes in code and merging conflicts will prevent the features from fully working correctly together before the deadline. | Project | 0.5 | 2 | 2 | 1.0 | Avoid | Merge conflicts are present and project does not work as intended | Katie | Became an issue |
| R7 | Given that roommates are human and are thus prone to miss-interpreting instructions, then there is concern that chores might not be completed as desired or as expected by the creator. | Project | 0.3 | 3 | 2 | 0.6 | Mitigate | Instructions weren't clear for a chore | Akshaya P | Watching |
| R8  | Given that our project relies on Supabase, then there is concern that Supabase goes down and we can no longer use it host our data and old data would be lost. | Business | 0.00001 | 1 | 4 | 0.00004 | Accept | All database calls fail | Oliver | Closed |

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
Use Chat GPT to create this template.
