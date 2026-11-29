# tests
1. Write or change the tests.
2. Run them and check that they **fail**, and fail for the expected reason.
3. Then do the implementation, and run the tests again until they pass.

- **No comments in tests.** 
- **Short, topical section names** Maximal 50 characters.
- **Setup must not hide the cases.** Put fixture setup in small helpers at the top of the file.
- **Don't repeat the same setup** Add the cases to the section that already has that fixture.

## file handling

  ```kode
  use ../../kxk ◆ testdir          

  dir = testdir 'ked-index-foo'  # below a mkdtemp root, unique per process and removed when the process exits
  ```