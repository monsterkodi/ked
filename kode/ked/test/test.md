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

The testDir is the root of the filesystem for a test run. Tests read and write only inside it and never copy anything into it from outside.

- `util.testDir name` is a directory below the testDir, created if missing.
- `util.testPath name` is a path below the testDir, nothing is created.
- `util.testFile path` is a file path below the testDir, its directory is created.
- The testDir is a `mkdtemp` directory, unique per process and removed when the process exits.

```kode
use ../../kxk ▪ slash util

dir  = util.testDir 'mytest'
file = slash.path dir 'out.txt'
```

### fixtures

Fixture files live in `kode/ked/test/files/<kind>/` and are committed. The harness copies that whole folder to `files/` in the testDir once, when it starts. Tests only ever see the copy, so they can change it freely.

```kode
use ../util ◆ harness

kodeFile = ked.testPath 'files/kode/shape.kode'
◯ ked.load 'files/text/ipsum.txt'
```

- `ked.testDir`, `ked.testPath` and `ked.testFile` do the same as the `util` ones.
- `ked.load path` opens a file of the testDir in the editor.
- `ked.loadFile` and `ked.openFile` refuse paths outside of the testDir.

To add a fixture, put the file under `kode/ked/test/files/<kind>/`. Generated fixtures sit next to their source in their own kind folder, like `files/kode/shape.kode` and `files/js/shape.js`.

### konrad fixtures

konrad's fixtures live in `kode/konrad/test/files/<kind>/`. `knrd.setupTestFixture` merges them into the same `files/` of the testDir before the konrad tests run, so a konrad kind must not reuse a kind name of ked.

```kode
compiler = util.testPath 'files/compiler'
fp =◯ knrd.fingerprint compiler
```

- `files/compiler` is a fake compiler for `fingerprint`, `fingerprintFiles` and `compilerMoved`.
- `rel`, `cachePath`, `isCurrent` and `stale` take a root, pass a testDir instead of using the repo.

### don't

- Don't read repo files in a test: no `◆dir`, no `../../..` paths, no absolute paths into the project.
- Don't copy files into the testDir from outside, no `nfs.copy` or `fs.copyFileSync` from the repo. Add a fixture instead.