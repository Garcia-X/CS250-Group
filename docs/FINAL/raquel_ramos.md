# Raquel Ramos - Team 11

## 1. My Part

I worked on the Complete Chore feature for the Roommate Chore Manager. This feature allows household members to mark chores as complete and view them in the Completed section of the dashboard. The completion status is saved in Supabase so it remains updated when the dashboard is refreshed.

**GitHub Issue:** [Complete Chore - Issue #___](https://github.com/Garcia-X/CS250-Group/issues/144)

## 2. My Code

**Merged Pull Request(s):**
- [Complete Chore Feature - PR #___](https://github.com/Garcia-X/CS250-Group/pull/149)

**Test Code:**
- [Testing for Mark as Complete___](https://github.com/Garcia-X/CS250-Group/blob/main/backend/markComplete.test.js)

## 3. My Tests

I created at least two tests to verify the Complete Chore feature based on the PR5 acceptance criteria.

### Test 1: Mark a Chore as Complete
- Checks that a chore can be marked as completed and returns a success message.

**Acceptance Criterion:** A household member can mark a chore as complete and have displayed under completed.


**Before implementation:**

![Test 1 Before](screenshots/raquel_ramos_test1_before.png)

**After implementation:**

![Test 1 After](screenshots/raquel_ramos_test1_after.png)

### Test 2: Keep the Chore Completion Status
- Checks that the backend returns a 400 error when required information is missing.

**Acceptance Criterion:** The chores added to the household should sill be there when the user log out and logs back in.

**Before implementation:**

![Test 2 Before](screenshots/raquel_ramos_test2_before.png)

**After implementation:**

![Test 2 After](screenshots/raquel_ramos_test2_after.png)

## 4. Full Suite

- Final test, every test pass.

![Full Test Suite](screenshots/raquel_ramos_full_suite.png)

**Remaining test failures:**
- None. 

## 5. My Risk

**Risk ID:** R2 Competition

**Did the trigger fire?** No

**What I did:** Right now we are not focusing on this risk, since its no relevant to a feature we need. But we are considering what other feature could be added, to make it a better option against other apps.

**Final Status:** Watching



**Risk ID:** R4 Delay

**Did the trigger fire?** No

**What I did:** We keep track of our work to not get behind.

**Final Status:** Closed

## 6. AI Disclosure

Use ChatGPT for the formatting of the document and helping figuring out why the test keep failing.
