# tests
Work test-first, **within a single turn**. The failing run is a check, not a stopping point.

1. Write or change the tests.
2. Run them and confirm they **fail**, and fail for the expected reason. If they fail for the wrong reason (typo, helper bug), fix the test and run again.
3. Implement, in the same turn, and run again until they pass.

- **No comments in tests.** 
- **Short, topical section names** Maximal 50 characters.
- **Setup must not hide the cases.** Put fixture setup in small helpers at the top of the file.
- **Don't repeat the same setup** Add the cases to the section that already has that fixture.

## file handling

  ```kode
  use ../../kxk ◆ testdir          

  dir = testdir 'testcase'  # below a mkdtemp root, unique per process and removed when the process exits
  ```