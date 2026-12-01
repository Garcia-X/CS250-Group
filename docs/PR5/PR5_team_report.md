
# PR5 Team Report

**Team Number:** 11 

**Team Members:** Akshaya Pathipati, Katie Le, Raquel Ramos, Oliver Beutz.

**Feature:** Working Chore Dashbord

**Feature Issue:**  [Working Chore Dashbord](https://github.com/Garcia-X/CS250-Group/issues/136)

---

## 1. Feature Scope

### Feature Description

The Working Chore Dashboard allows users to create, delete, and mark chores as completed.

### User Story

As a roommate, I want a working chore dashboard, so that I can ensure that each person knows their responsibilities to the household and keep everyone accountable.

### Acceptance Criteria

Write at least **3 acceptance criteria**. Each criterion must be specific and testable with a yes-or-no answer.

1. Create Chore: Can a user create a chore, and does the newly created chore appear on the dashboard?
2. Delete Chore: Can a user delete an existing chore, and does it disappear from the dashboard?
3. Complete Chore: Can a user mark an existing chore as completed, and is its completed status displayed on the dashboard?

### In Scope

List what the team plans to include in this feature.

- Create new chores.
- Delete existing chores.
- Mark chores as completed.
- View the dashboard and see the list and status of chores.

### Out of Scope

List what the team will **not** build as part of this feature. Requests for these items will require a change request.

- Assigning chores to specific roommates.
- Adding due dates to chores.
- Providing a calendar view of chores.

---

## 2. Top Risks

Identify the **top 3 risks** from the team's `risk_register.md` and explain why they rank highest. Use the same risk IDs and exposure values shown in the risk register.

### Risk 1: [R1 Service Switch]

- **Risk (CTC):** Given that roommates don't find that the dashboard doesn't have enough functionality for their needs, then there is concern that they might not use our product.
- **Exposure:** 8.4
- **Why it ranks among the highest:** If roommates don't find our system sufficient to fulfill their needs, they won't use it, rendering our weeks of work on the dashboard useless. 

### Risk 2: [R2 Competition]

- **Risk (CTC):** Given that other apps already offer chore management features, then there is concern that users may prefer those apps because they offer more features.
- **Exposure:** 4.5
- **Why it ranks among the highest:** Sudden competition could result in our users being led away, especially if they have better features than us. 

### Risk 3: [R3 Previous Team Code]

- **Risk (CTC):** Given that the Roommate Chore Manager project was inherited from the previous team and some features are not implemented fully, then there is concern that the new added feature will require additional changes to existing code and delay development.
- **Exposure:** 1.8
- **Why it ranks among the highest:** We would have to spend additional time to correct these oversights on top of the time already spent working on the project.

---

## 3. Change Control

In **3–5 sentences**, explain how the team will handle requests to change the agreed feature scope.

Address all of the following:
- Record each requested change in writing, such as a GitHub Issue.
- Estimate the additional work or cost in development days.
- Have the team review and decide whether to accept, reject, or postpone the change.
- Update the feature scope and risk register if the change is approved.

**Team change-control process:**

Any change request to the agreed Chore Dashboard feature scope will be discussed during a team meeting and be recorded as a Github issue describing the requested change. The team will estimate the additional development work in days (Max 1 day) and consider how the change will affect the project deadlines and responsibilities. All team members will review the request and decide to accept, reject, or postpone the change. If the change is approved, the team will update the feature scope and risk register to reflect the new requirements and any additional risks. Changes will not be made if a team member denies the request.

---

## 4. Board Snapshot

Insert a screenshot of the team's GitHub Project board below. The board must show one issue for each piece of the feature, an assigned owner for every issue, and all issues in the **Todo** status.

Save the screenshot at `docs/PR5/screenshots/board.png`.

![GitHub Project Board](screenshots/board.png)

---

## 5. Build Plan

Explain who will build each part of the feature between PR5 and the December 10 development deadline. Assign a specific team member to each task.

| Feature Part / Task | Assigned Owner | Planned Work |
|---|---|---|
 
| Create dashboard | Oliver Beutz | The UI for a dashboard at the dashboard.html link the previous group has specified |
| Create chore | Akshaya Pathipati | Displayable icons for the dashboard with names and descriptions, instructions, due dates, and assignees |
| Delete chore | Katie Le | Removing the chore form the database and the dashboard |
| Mark chore as completed | Raquel Ramos-Ramirez | Update the field in chore object to be marked as done for all dashboard viewers |

---

## Final Review Checklist

Before submitting PR5, make sure the team has completed the following:

- [ ] Feature is described in one sentence.
- [ ] User story follows the required format.
- [ ] At least 3 testable acceptance criteria are included.
- [ ] In Scope and Out of Scope lists are complete.
- [ ] Feature Issue from PR4 is linked.
- [ ] Top 3–5 risks are explained and match the risk register.
- [ ] Change control is explained in 3–5 sentences.
- [ ] GitHub Project board has an issue for each piece of the feature.
- [ ] Every board issue has an owner and is in Todo.
- [ ] Board screenshot is saved as `screenshots/board.png`.
- [ ] Build plan assigns each feature task to a specific person.
- [ ] Team report and supporting files are committed to the team's own branch and submitted through a teammate-approved PR.


AI Disclosure: ChatGPT Was use to create this templet.
