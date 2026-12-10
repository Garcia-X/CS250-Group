  # Akshaya Pathipati: Team 11

## 1. My Part: 2 to 3 sentences on what you built, with the Issue link  
  
Issue Link: [#142](https://github.com/users/Garcia-X/projects/5/views/2?pane=issue&itemId=323988590&issue=Garcia-X%7CCS250-Group%7C142)  
    
My part of the new feature has to do with the creation of chores. I mainly worked on the chore class, the SQL for the chore table, and the API endpoints responsible for sending chore information to the database.  

## 2. My Code: links to your merged PRs  
  
Link: [#147](https://github.com/Garcia-X/CS250-Group/pull/147)  
  
## 3. My Tests: links to your tests, each with the acceptance criterion it checks, and your before and after screenshots embedded  
  
Test #1: Household ID is Required (Lines 31-43 in [server.test.js](/backend/server.test.js))  
Acceptance Criterion: Create chores, for every chore created, there must be a corresponding household ID linked to it  
  
Test #2: Non-empty Chore Name is Enforced (Lines 45-67 in [server.test.js](/backend/server.test.js))  
Acceptance Criterion: Create chores, for a chore to be created it must have a non-empty name  

Before:  
![before](FINAL/screenshots/akshaya_pathipati_test_before.png)  
  
After:  
![after](FINAL/screenshots/akshaya_pathipati_test_after.png)  
  
## 4. Full Suite: embed your full_suite.png. List any test still failing with a one-line reason.  
  
Full Suite:  
![full suite with all 12 tests passing](FINAL/screenshots/full_suite.png)  
## 5. My Risk: the risk ID, whether the trigger fired, what you did, and its final status  
  
R1: Given that roommates don't find that the dashboard doesn't have enough functionality for their needs, then there is concern that they might not use our product.  
  
  This risk never triggered, so its current status is "watching." To mitigate this risk, we called a meeting to decided which features would be most appealing to our users and built with that in mind.  
  
  
R7: Given that roommates are human and are thus prone to miss-interpreting instructions, then there is concern that chores might not be completed as desired or as expected by the creator.   
  
  This risk also has yet to trigger, but it is still a possibility, so we are also "watching" this one. To mitigate this risk, we are thinking of adding a discription and instruction section when creating a chore.  

## 6. AI disclosure note, if a tool helped you build, test, or debug  
  
ChatGPT was used to fix the tests for chores when they didn't work after I wrote them.
