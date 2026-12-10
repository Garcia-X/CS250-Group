# Oliver Beutz

1. My Part: I added a method to server to pull chores from the database under one household. Additionally, I added the dashboard's html which is controlled by `dashboard.js`. I made `dashboard.js` call that server function then display each chore. [issue #121](https://github.com/Garcia-X/CS250-Group/issues/121)
2. My Code: [PR #150](https://github.com/Garcia-X/CS250-Group/pull/150)
3. My Tests:\
Test1 Criterion: Does an error prevent a user from rendering chores while not logged in to a household?
![oliver_beutz_test1_before](screenshots/oliver_beutz_test1_before.png)
![oliver_beutz_test1_after](screenshots/oliver_beutz_test1_after.png)\
Test2 Criterion: Can `renderDashboard()` render some chore returned by `fetchChore()` on dashboard.html?\
![oliver_beutz_test2_before](screenshots/oliver_beutz_test2_before.png)
![oliver_beutz_test2_after](screenshots/oliver_beutz_test2_after.png)
4. Full Suite:\
![oliver_beutz_full_suite](screenshots/oliver_beutz_full_suite.png)\
No tests fail.
5. My Risk:\
I accepted both R5 and R8. They remain untriggered. I updated them to closed.
6. AI disclosure note: ChatGPT 5.6 Luna Codex and Gemini sponsored this project, especially the testing. I was able to do most without help.
