# differ

a more beautiful history and a fancy diff view: an editor that shows patches the way the delta tool does

in this plan `delta` in backticks is the mode, delta without them the tool, the reference

## aim

- history: commits and their files, drawn with crumbs
- patch: a commit, the working tree or a single file as one scrolling, readonly, syntax colored view
- the mapping from git output to lines, cells and spans is reusable for other features, not only for the differ

## today

- `view/menu/differ` is a searcher: a choices list over the editor
- `differ.status` (cmd+i) listed the added and modified lines of changed files, with searcherfile headers, it is replaced by the delta view
- `differ.history` lists commits and their files as plain text lines
- `differ.patch` shows the raw `+`/`-` lines of a commit
- `util/git` parses `git diff -U0` itself (`git.diff`, used by the gutter and `gitblock`) and parses patches with kermit (`git.patch`)

## layers

### tool/diff

pure functions, added to belt, following the belt rules: static, no state, plain data, arguments untouched.

- git text ▸ patch data: files, ghunks, lines
- patch data ▸ rows for the two sides
- rows ▸ spans: line numbers, add and del backgrounds, emphasized words inside couples
- pairing of deleted and added lines into couples, word diff of a couple

nothing in tool/diff knows about views, git processes or the theme.
the only source is the output of `git diff`, there is no differ of our own.

### diff modes

the diff view is a fully fledged editor: a feature of the editor, so every editor can display diffs, the popo editors included.

two editors side by side, from the outside it is one:

- `delta` is the master mode, it runs in the editor that has the feature: the right pane, the new side
- `delta` creates a second editor for the left pane, the old side, from the screen of its state cells
- `gamma` runs in the left editor, left of `delta`
- the right pane is the main one: cmd+return, scroll sync, and it is the one shown alone
- both panes are readonly for now (`state.readOnly`)

almost everything lives outside the editor. the modes may change the layout of their editor,
but the editor knows nothing about diffs: it only calls generic mode hooks, which any mode could use.

modes get no reference to their editor, that invites bad feature separation.
`delta` and `gamma` are a couple with equal knowledge: `delta.gamma` is the gamma mode, `gamma.delta` the delta mode.
the link back was added for the jump from the left pane. delta extends gamma, but the left pane has its own gamma instance,
so an override in delta never reaches it.
`delta.gammaEditor` is gamma's editor, delta creates it. a link from `delta` to its host editor is still only added when a need arises.

the generic mode hooks the editor calls, all with the state, none of them about diffs:

| hook                        | what a mode can do with it                                                |
|-----------------------------|---------------------------------------------------------------------------|
| `layout state x y w h`      | take part of the editor rect, returns the rect left for the editor cells  |
| `postDraw state`            | exists, draws the views the mode owns                                     |
| `viewChanged state view`    | the view of the state changed, called before its `view.changed` event     |
| `mouseItems state`          | the views the mode owns that get mouse and wheel events before the editor |
| `onKey state key event`     | called before the focus check, routes keys to a focused view of the mode  |
| `rowBg state y`             | a background color for the whole row of line y, after markd's code blocks |
| `gutterBg state y`          | a background color for the gutter of line y, below git marks and selections |
| `bgSpans state y`           | background spans `[x1 x2 color]` for line y, drawn like the color spans   |
| `lineno state y`            | the line index the gutter shows, null for a blank, undefined keeps the default |
| `stop`                      | exists, hides the owned views and gives the space back                    |

`onKey` is needed because the host editor drops every key when it has no focus,
and `ked` only sends keys to its own key handlers, which don't include `gamma`'s editor.

the editor routes every mouse and wheel event to its `mouseItemsForEvent` first, the mouse items of its modes by default.
an item that returns `redraw` ends the routing. an item that returns something else, its hover, marks the event as handled for the editor's own hover check, the way `ked` does it between its handlers. so the editor stops hovering, and enters again with its own pointer, when the mouse leaves the item.
gamma returns its visible file headers, delta adds gamma's editor. a fileeditor with a sheet adds the editors of the nodes, but not for the wheel or a cmd/ctrl press.
a hidden editor ignores mouse and wheel events, before its mode items get them.

the differ routes to its diff editor the same way, through the `mouseItems` of the view, no overrides of its own.
`showDiffed` switches them together with the diff editor: input, input2 and choices for the history list, the diff editor alone for a commit, the commit input and the diff editor for cmd+i.
`inputchoice.onWheel` loops over the mouse items instead of naming its input and choices.

### code

- `edit/mode/gamma.kode` shows drows in one pane: readonly, syntax spans per row (`syntax.setSpans`), row backgrounds, emph spans, gutter numbers
- `edit/mode/delta.kode` extends gamma: it creates `gamma`'s editor, links the two modes, splits the layout in half, syncs scroll and cursor rows, routes keys
- `delta` creates `gamma`'s editor once and only hides it when it stops: a gutter registers global listeners it never removes
- focus follows the mouse like everywhere in ked
- both editors have the `mouse` feature: the text mouse handling of the editor class, press, multi-click, drag selection and the text pointers. the file headers set the hand or the text pointer themselves
- `setPatch patch root sources solo` loads the panes, `setSolo` switches between solo and dual mode, see `solo and dual`
- return and cmd+return open the file at the new line of the cursor row, or the nearest new line of the same file, in both panes.
  gamma's `handleKey` is the one place for the keys. on a code row the left pane's `jumpToFile` calls `delta.jumpToFile`,
  delta overrides it for its own pane. the cursor rows of the panes are the same, so delta's row is the target
- the cursor rows follow each other through the `cursorsSet` hook of both modes, the scroll rows through their `viewChanged` hook: `followCursor` and `followView` in delta, `follower leader`, no listeners

- both sides have the same number of rows, from tool/diff: a line missing on one side is an empty filler row without a line number
- nothing wraps, so aligned rows stay aligned
- vertical scroll and the cursor row are synced through the `viewChanged` and `cursorsSet` mode hooks
- syntax comes as precomputed spans per row, filler rows don't disturb it
- file and ghunk headers are aligned rows in both panes, the differfile header is laid over the full width
- the gutter shows the file line numbers from the rows, blank for fillers

### differ

the menu: status, history, patch. it runs git, hands the text to tool/diff and the result to a diff editor.

- the history popup shows the diffs in the overlay
- later maybe a shortcut that loads a diff into the fileeditor
- the differ owns a plain editor `differ_diffed` with the features `gutter` and `delta`, laid out in the rect of the choices
- a commit is `git show --format= --no-color --no-ext-diff -U3 -M rev`, a file of a commit adds `-- path`
- the config `diff.ignore` lists extensions a commit leaves out, default `js`: `-- . ':(exclude)*.js'`. a file chosen in the history is always shown
- esc goes back from the diff to the history list, a file opened from the diff closes the differ
- in cmd+i, esc in either pane focuses the commit input, esc in the input closes the differ
- a commit or a file of the history shows no inputs: they collapse and the diff editor takes their rows. only cmd+i keeps its commit input above the diff
- the diff covers the full terminal width, over dircol and funcol. the history list keeps the width of the finder popups

## layout

side by side only, there is no unified view.

- the right pane is the new side, the left pane the old side
- when there is not enough space, the panes scroll horizontally and solo mode drops the left pane
- overlong lines are reached by horizontal scrolling, nothing wraps or is cut off

## context

`git diff -U3`, like delta: three unchanged lines around each change, so a change is seen in its surroundings.

## syntax

the full old and new files are highlighted, the rows take their spans from there, so multi-line strings and comments are right.

- the new file is the file on disk for the working tree, `git show rev:path` for a commit
- the old file is `git show rev^:path`, or `HEAD:path` for the working tree
- ghunk-only highlighting is the fallback for huge or binary files
- the differ reads all sources of a commit with one `git cat-file --batch` (`git.blobs`), blobs over 1MB are skipped
- `setPatch patch root sources` takes `sources[fi] = {old new}` texts, a `del` row takes its spans from the old text, an `add` row from the new one
- a source is highlighted only up to the last line a pane needs
- rows without a source fall back: the rows of one file in one pane are highlighted as one block
- the 490KB commit c05ebc24 took about 1100ms, mostly generated js. with `diff.ignore` it takes 200ms

## couples

a couple is a deleted line and the added line it became, the two lines that diff against each other.

- a run of deleted lines and the run of added lines after it are aligned like delta does it:
  the order is kept, but a line may stay single when no line on the other side is similar enough
- coupling in plain order would pair unrelated lines as soon as one line was removed and another one added
- the rows of dual mode follow the couples: a couple shares a row.
  the single lines between two couples share rows too, the shorter side gets fillers
- the changed parts get the emph background

### word diff

- a line is split into tokens: runs of blanks, runs of word characters, every other grapheme on its own
- the common head and tail of the tokens are kept, the rest is diffed by a longest common subsequence.
  without the trimming `a.b.c` ▸ `a.x.y.c` would emphasize `.x` and `y` instead of `x.y`
- the changed tokens of a line are its xspans, touching ones merged

### similarity

- the similarity of two lines is 1 minus the share of changed graphemes, blanks not counted. two blank lines are similar
- two lines are coupled when their similarity is at least the config value `diff.similarity`, default 0.4
- that is delta's default `max-line-distance` of 0.6, turned around
- a pair of runs is aligned by a dynamic program that maximizes the summed similarity of the couples.
  runs with more than 10000 line pairs are coupled in plain order instead, each pair still has to reach the threshold
- tool/diff takes the threshold as an argument, the caller reads the config

`similarityOfDiffTexts` splits both lines into tokens and computes 1 − changed graphemes ÷ all graphemes of both lines.
1 is the same line apart from blanks, 0 has nothing in common:

| old                 | new                  | similarity |
|---------------------|----------------------|-----------:|
| `@handle key`       | `@handle key event`  | 0.80       |
| `x = a + b`         | `x = a - b`          | 0.80       |
| `return foo(bar)`   | `return baz(qux)`    | 0.57       |
| `if a then b`       | `for x in list`      | 0.00       |
| `    indent`        | `  indent`           | 1.00       |

a couple shares a row, both sides get the `couple` background and the changed parts the `emph` background.
a line that stays single gets the plain `add` or `del` background and no emph.
between two couples it shares a row with a single line of the other side without being compared to it, otherwise a filler stands opposite.

the direction of the threshold, higher is stricter:

- towards 1: only nearly identical lines couple, rewritten lines show as blocks, red on one side and green on the other.
  at 1 only lines that differ in blanks alone are coupled
- towards 0: more lines couple, even with little in common, and the emph covers most of the line.
  at 0 every deleted line is coupled with an added line as far as the order allows, `if a then b` and `for x in list` stand side by side, all emph
- at 0.4 a couple needs a bit more than half of its graphemes in common: `return foo(bar)` ▸ `return baz(qux)` is a couple, a line written anew is not

## colors

a new `diff` section in theme.noon: add and del backgrounds, emph backgrounds, line numbers, ghunk header.
seeded from the `kodi` delta palette in `~/.config/delta/themes.gitconfig`. `bg_git_*` stays for the gutter.

## headers

- file headers are `view/menu/differfile`, a clone of searcherfile: dir crumbs, a file bubble, a divider line to the right edge
- the crumbs have the blue shades of the dircol crumbs when the shelf is not active (`theme.dirtree.crumbs`)
- added, deleted, modified and renamed are encoded in the color of the file bubble (`file modified` `file added` … in the `diff` theme), no icon for now
- `divider` is the color of the line right of the header, `divider bg` the background of the whole header row
- the left pane shows the old path, the right pane the new one
- ghunk headers: line number and the function text git puts after `@@`

gamma keeps a differfile per visible file row and lays it over the row in `postDraw`.
the text of a file row is the parts of the path, each with a blank on both sides: `" kode  ked  file.kode "`.
it has the width of the crumbs and the bubble, so a cursor x on the row is a column of the header.

## actions

- in the history, enter and click on a file show its diff, on a commit header the whole commit
- in the diff editor return and cmd+return jump to the line of the cursor in the fileeditor
- the cursor on a file row highlights the crumb or the bubble under it, like a mouse hover, only in the focused pane
- cmd+return or a click on a crumb shows the dircol and reveals the directory in the dirtree, on the bubble it opens the new file
- both close the differ, it hides on `file.open` and `dircol.reveal`
- `dirtree.reveal` now selects the revealed item after opening its parent
- alt+, and alt+. jump to the previous and next file header in either pane, like the file headers of the searcher. the cursor lands on the bubble, the header row scrolls to the top
- alt+up and alt+down jump to the previous and next ghunk header, over file borders. the cursor goes to the start of the row, the ghunk scrolls to the top, with its file header above it if it is the first ghunk of the file. in a normal editor these keys move lines, the panes are read only
- with the focus in the commit input of cmd+i the jumps move the diff's cursor
- the mouse pointer is a hand over the crumbs and the bubble, the text beam over the lines and the divider, the vertical-text beam over the line numbers, the scroll bar its own hand
- gamma's editor has a scroll bar on the left (`scroll`), delta's on the right (`scrllr`), the line numbers sit next to the text

## status

cmd+i is the diff editor for the working tree, `git diff HEAD` and the untracked files, both filtered by `diff.ignore`.
an untracked file becomes an added fpatch through `gitDiffForNewFile`, binary and larger than 1MB are skipped.
the old sources come from `HEAD:path`, the new ones from the files on disk.
it starts in dual mode, the delta pane has the focus (`status` ends with `@diffed.grabFocus()`).
esc closes the whole differ, not only the diff.

the differ only handles keys while it owns the focus (`ownsFocus`: its inputs, the delta or gamma editor), otherwise `onKey` returns false so the focused view gets them.
tab and shift+tab cycle the left input, the right input and the diff.
the left input shows the info bubbles `N files` (when delta or gamma has focus with the file index of the cursor row) and `N ghunks`.
the right input searches inside the delta pane like the searcher: it shows the match index and total, return, down and up jump between matches.

## solo and dual

delta has two modes: `dual` shows gamma's pane on the left and its own on the right, `solo` only its own, without gamma.
both the history and cmd+i start in dual mode. `@solo` in delta is the flag, `setSolo` switches, `setPatch` takes it as its last argument.
the rows keep their own names: `dualRowsForPatch` for dual mode, `singleRowsForPatch` for solo mode.

in solo mode the config `diff.soloShowsDeletedLines` decides about the deleted lines, default false:

- false: they are filtered out, together with the filler rows of dual mode
- true: they are taken over from gamma, as `del` rows between the other rows, in git's order.
  they look the same as in gamma: the same background, emph and syntax keys, the syntax from the old file. their line number is blank

switching keeps the cursor on its row: the row of the focused pane is found again by file, ghunk and dline index.
a deleted line in solo mode lands on its row in gamma, a filler row goes by gamma's row next to it, a filtered line on its ghunk header.

keys while a diff is shown, claimed by the differ before ked's global keys (`claimsKey`):

|key combos| |
|--|--|
| cmd+[             | focus the left pane. from the left pane, or in solo mode, the commit input of cmd+i |
| cmd+]             | focus the right pane                                                                  |
| alt+cmd+[ alt+cmd+] | switch between solo and dual mode                                                   |

## tests

- every pure function in tool/diff gets tests, written with the function
- the modes, views and the differ are not tested while they are built, the design will change on the way
- ui and usability tests come at the end

## history

- a commit row is its message, no date
- files and folders are drawn with crumbs
- usability is planned from a high level only, details come from using it

## vocabulary

belt is one flat namespace. names follow the belt style `resultForInput` (`linesForText`, `rangeForSpan`)
and need no prefix: a name contains a diff word (`diff` `patch` `ghunk` `couple` …), so it is clear it belongs to tool/diff.
a function without such a word probably belongs into another part of belt.

arguments are short, without prefix, and the same shape has the same name in every function.
the shapes get `❖` markers in tool/diff, so they show up in the index.

`hunk` alone would be found by every grep for `chunk`, a belt word for non-whitespace characters.

## shapes

two layers: the neutral patch data, the same whatever the layout, and the rows of a layout.

line numbers are 0-based line indices like every `y` in belt, the gutter adds 1.
`x` values are grapheme indices into the line text, like everywhere in belt.

### patch data

    ❖ patch   [fpatch…]                                    # the parsed output of one git diff, in the order git prints the files
    ❖ fpatch  {status oldPath newPath binary ghunks}       # the part of a patch for one file
    ❖ ghunk   {oldStart oldCount newStart newCount header dlines couples}   # one @@ block of a file
    ❖ dline   {op text old new noeol}                      # one line of a ghunk
    ❖ couple  [d a]                                        # indices into dlines: the deleted line d and the added line a it became
    ❖ xspan   [x1 x2]                                      # an emphasized part of a line text, x2 exclusive

- `status` is `added` `deleted` `modified` `renamed`, it picks the color palette of the header
- `oldPath` is null for an added file, `newPath` null for a deleted one
- a pure rename and a binary file have no ghunks
- `header` is the text git puts after the second `@@`, empty if there is none
- `op` is ` ` `-` `+`, `text` the line without the op
- `old` and `new` are the line indices in the old and the new file, null on the side the line doesn't exist
- `noeol` marks the last line of a side that has no newline, the `\ No newline at end of file` that follows it in git's output

### rows

    ❖ drow    {kind text num fi gi di emph}                # one row of one pane

- `kind` is `file` `ghunk` `ctx` `del` `add` `fill`
- `text` is the line text, the file path for `file`, the header for `ghunk`, empty for `fill`
- `num` is the line index in the file of this pane, null for everything that is not a line
- `fi` `gi` `di` lead back into the patch data: the fpatch, the ghunk, the dline. a row has as many of them as it needs
- `emph` is a list of xspans, only on the rows of a couple

`drow` holds no colors: the mode maps the kinds to theme colors and takes the syntax spans from the highlighted full file at `num`.

### functions

| function                        | result                                                                          |
|---------------------------------|---------------------------------------------------------------------------------|
| `patchForGitDiff text similarity` | patch, couples included                                                       |
| `gitDiffForNewFile path text`     | git diff text that adds an untracked file                                     |
| `couplesForGhunk ghunk similarity` | the couples of the ghunk, the aligned runs of deleted and added lines        |
| `emphSpansForCouple ghunk couple` | `{old new}`, two lists of xspans: the parts that changed in the deleted and the added line |
| `dualRowsForPatch patch`        | `{left right}`, two equally long lists of drows                                 |
| `singleRowsForPatch patch deleted` | the drows of solo mode, without fillers, with the deleted lines as `del` rows if `deleted` is true |
| `drowIndexOfKind drows y dir kind` | the index of the next row of `kind` after `y` in direction `dir` (1 or -1), or null |

## worked ghunk

git prints:

    diff --git a/kode/ked/edit/editor.kode b/kode/ked/edit/editor.kode
    index 1a2b3c4..5d6e7f8 100644
    --- a/kode/ked/edit/editor.kode
    +++ b/kode/ked/edit/editor.kode
    @@ -10,7 +10,7 @@ ■editor□draw
         onKey: key event ->
     
             ⮐  if not @hasFocus()
    -        log 'key' key
    -        @handle key
    +        @handle key event
    +        @redraw()
     
         onBlur: =>

`patchForGitDiff` makes one fpatch:

    status:  'modified'
    oldPath: 'kode/ked/edit/editor.kode'
    newPath: 'kode/ked/edit/editor.kode'
    ghunks:  [ oldStart:9 oldCount:7 newStart:9 newCount:7 header:'■editor□draw' dlines:… couples:[[4 5]] ]

| di | op  | old  | new  | text                          |
|----|-----|------|------|-------------------------------|
| 0  | ` ` | 9    | 9    | `    onKey: key event ->`     |
| 1  | ` ` | 10   | 10   |                               |
| 2  | ` ` | 11   | 11   | `        ⮐  if not @hasFocus()` |
| 3  | `-` | 12   | null | `        log 'key' key`       |
| 4  | `-` | 13   | null | `        @handle key`         |
| 5  | `+` | null | 12   | `        @handle key event`   |
| 6  | `+` | null | 13   | `        @redraw()`           |
| 7  | ` ` | 14   | 14   |                               |
| 8  | ` ` | 15   | 15   | `    onBlur: =>`              |

the deleted run is 3 4, the added run 5 6. `@handle key` and `@handle key event` are similar, they become the couple `[4 5]`.
`log 'key' key` and `@redraw()` have nothing to do with each other and stay single.
plain order would have coupled `log 'key' key` with `@handle key event`.

`emphSpansForCouple ghunk [4 5]` ▸ `old:[] new:[[19 25]]`, the ` event` that was added.

`dualRowsForPatch`, a row of the left and the right pane side by side:

| row | left                        | right                              |
|-----|-----------------------------|------------------------------------|
| 0   | file                        | file                               |
| 1   | ghunk `■editor□draw`        | ghunk `■editor□draw`               |
| 2   | ctx 9 `onKey: key event ->` | ctx 9 `onKey: key event ->`        |
| 3   | ctx 10                      | ctx 10                             |
| 4   | ctx 11 `⮐  if not @hasFocus()` | ctx 11 `⮐  if not @hasFocus()`   |
| 5   | del 12 `log 'key' key`      | fill                               |
| 6   | del 13 `@handle key`        | add 12 `@handle key event`, emph `[[19 25]]` |
| 7   | fill                        | add 13 `@redraw()`                 |
| 8   | ctx 14                      | ctx 14                             |
| 9   | ctx 15 `onBlur: =>`         | ctx 15 `onBlur: =>`                |

`singleRowsForPatch patch false`: rows 0 1 2 3 4 6 7 8 9 of the right pane, the filler is gone.

`singleRowsForPatch patch true`: the dlines in git's order, del 12 and del 13 before add 12 and add 13.
a `del` row of solo mode has no `num`, the line doesn't exist in the new file, `di` leads to its old index.

## git

- the text comes from `git --no-pager diff --no-color --no-ext-diff -U3 -M`, the pager is delta and has to be skipped
- a commit is `git show --format= rev`, `rev^..rev` fails for the first commit
- the paths are read from `---` `+++` and `rename from` `rename to`, the `diff --git` line is ambiguous for paths with blanks. a binary file without those lines is the exception
- `@@ -0,0 +1 @@`: a missing count is 1, a start with count 0 is the line after which the lines were added or removed

## open

- cmd+[ cmd+] alt+cmd+[ shadow the dircol and funcol keys while a diff is shown
- the wheel over a sheet still has its own logic in `fileeditor.onWheel`, the focused node scrolls even when the mouse is over another one
- the history list still has its old look
- unify `git.diff`, `gitblock` and the gutter with tool/diff, later, without influencing this feature
