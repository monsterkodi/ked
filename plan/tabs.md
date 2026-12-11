# tabs

ked keeps several buffers open, one in the fileeditor and the others parked as tabs.
first needed by the /ide openDiff, now diff tabs show coco's `showDiff`, see plan/coco.md.

## titletabs

- lives in `view/title/titletabs.kode`, owned by title
- stores and manages the parked tabs, and draws them
- the api for mcp/ide is here too, until it grows: `open name tab`, `close name`, `closeKind 'diff'`, `list` for `getOpenEditors`

## a tab

- `kind` 'file' or 'diff', `name` the `tab_name` of a diff, `file` the path, empty for a newFile
- a full snapshot of the buffer: the whole state, not a cherry-picked list of fields, see below
- undo and redo survive parking

### the whole state

the fileeditor keeps its one `editor.state`, a tab takes its members:

- parking moves every own non-function field of the state into the tab, loading moves them back
- `titletabs.keep` stays with the live state:
  the wiring `cells` `name` `listeners` `hasFocus` `allowedModes`, the screen's cell rect `cellRectId` `cellRectFg`,
  the editor config `wrappable` `scaling` `scales` `scaledExts`,
  and `novim`: the register and the jump list are shared by all buffers, as they are across file loads
- references are moved, not copied: `s` `h` `r` `segls` `syntax` `wrap` `readOnly` the caches
- a fresh buffer takes the members of a donor `new state cells owner`
- the mode instances stay with the live state, as they do across file loads.
  a tab stores the names of its active modes, loading it stops and starts modes to match, then `mode.textLoaded`
- nothing is re-wired: the holders keep `@state`, the listeners stay attached, the modes keep their state
- the listeners don't see the members change, so loading a tab emits
  `lines.changed` `view.changed` `colors.changed` `sue.changed` `cursorsSet` `selectionsSet` once

not a state object per tab: every holder would need re-pointing (title, gutter, susan, finder, mapscr, ide),
the listeners moved over, and the modes key their active list by `state.name`, so the tab states collide.

outside the state, swapped by hand:

- `ked.currentFile` (through `setCurrentFile`), `title.setFile`, the terminal title
- the editor rectree (`setRectree` / `delRectree`)
- the gutter changes, `git.diff` again after loading
- `mapscr.reload`, `mode.textLoaded`, `file.loaded`

## keys

- `cmd+t` parks the active buffer as a tab and opens a newFile
- `cmd+n` and the menu's new file (`ked.createFile`) replace the buffer, except a note (see notes): that one is parked like `cmd+t`
- `shift+cmd+t` closes the active buffer, the first tab moves in, a fresh newFile if none is left
- a dirty buffer needs `shift+cmd+t` twice in a row, the first one shows a message.
  any other key disarms it, bare modifier presses don't
- `shift+alt+cmd+t` closes all parked tabs and keeps the buffer, twice in a row when a tab is dirty.
  `closeArmed` holds what armed it, so the two close keys don't confirm each other
- `alt+cmd+=` loads the last tab and parks the buffer first, so repeating it goes round all tabs.
  `alt+cmd+-` loads the first tab and parks the buffer last.
  `alt+2` … `alt+9` load the 1st … 8th bubble (`ked.loadTabAt`), `alt+2` replaced filepos goForward.
  `ctrl+tab` doesn't reach ked, kitty probably takes it. no key tests until the keys are settled
  or there is a way to ask for the right keys
- `cmd+w` stays the window close

## loading

- opening a file replaces the active buffer, as today. tabs come from `cmd+t`, openDiff
  and `file.openTab`: cmd+click and cmd+return on a file in the dircol.
  `ked.openTab` parks the buffer first, unless it is a clean untitled one, a parked file switches to its tab.
  `ked.loadFile` parks a diff tab or a note the same way, and clears `titletabs.active` for the file
- opening a file that is parked switches to its tab, a row and column go through `goto.line`
- clicking a bubble loads that tab, the old buffer is parked as the first tab
- `cmd+t` parks the old buffer as the first tab too

## bubbles

- one bubble per parked tab, the active buffer has no bubble, it is the titlefile
- after the marks (undo `<`, redo `>`, the cursor, selection and highlight counters), on the dark bar.
  the caps' empty color is `theme.title.dark`. they shrink in `hbox_shrink` before the crumbs do
- too narrow: `titletabs.fit` finds the longest label limit that fits, longer labels are cut and end in `…`
  (`titlefile.setLimit`). the space is what title has left after the fixed parts and the minimum widths of
  crumbs and message. no label gets shorter than icon, space, one letter and `…`, past that the bubbles overflow
- label: the file name, `untitled` for a newFile, the title of a message tab with the envelope icon (`icons.msg`),
  a `●` in `theme.title.dirty` when dirty. titlefile draws the dot, for the current file too: `title.fit` passes `state.isDirty()`
- widths are graphemes, not code units: `titlefile.width` and `titletabs.width`, `draw` walks `kseg`.
  an icon with a variation selector (`✉︎`) used to take two cells and shift the name
- a themed background, a `theme.title.tabs` key

## disk

- the watcher keeps watching every parked file, a loaded file is never unwatched
- `titletabs.fileChanged` gets every `file.change` from `ked.onFileChange`
- modify: the tab turns stale, a clean stale tab reloads when it is loaded, a dirty one keeps its text
- rename with an `oldPath`: the tab follows the file
- delete: a clean tab is dropped, a dirty one stays

## restart and quit

- the execve restart keeps every tab, dirty ones and their history too, the way the session state goes
- until then the restart refuses when the buffer or a tab is dirty (`titletabs.anyDirty`)
- a normal quit stores the paths of clean file tabs in the session: `ked.saveTabs` in shutdown, `editor▸tabs`
- `ked.restoreTabs` in startup, not with `--fresh`: a restored tab has only a `file`,
  loading it parks the buffer, gives the state fresh members and runs `loadFile`.
  `editor▸file` among them is no special case, `loadFile` switches to its tab
- quit doesn't warn about a dirty active buffer today, so it doesn't warn about dirty tabs either
- diff tabs are stored with their patch: `{kind:'diff' name label dir patch}`, `patch` is the JSON of `{patch root sources solo}`.
  `titletabs.diffEntry` and `diffTab` convert, a restored diff tab has no state and shows its patch when it is loaded.
  the diff in the editor is stored with `current:true`
- notes are stored too, see the next section

## notes

a buffer without a file is a note. `titletabs.active` is its meta: `{text}` for an untitled buffer, `{label text}` for a message tab.
`text` is what cmd+r reverts to and cmd+s replaces with the buffer. `newFile` sets the meta and `loadFile` clears it,
so the meta of one buffer never sticks to the next one (cmd+s on a new buffer once overwrote the text of a message tab).

- message tabs come from the `message` post with a body: `titlemsg` logs them and emits `message.tab`,
  `ked.addMessageTab` appends the tab at the end, nothing is shown in the title and the focus stays.
  the tab is fully wrapped, `md` syntax, markd on. `ked.makeNote label text` builds it, untitled notes use it without label
- a note is a parked tab like any other, with `label`, `text` and `file: null`. `metaOf` and the meta list know `text`
- `editor▸tabs` is one ordered list: a path for a file, `{label text}` for a note, `current` for the note in the editor.
  a parked empty untitled buffer is skipped, the empty one in the editor is stored as `current` so the restart shows it, not the menu. `text` is one noon multi-line value, lists of lines don't survive the format.
  a restored note is clean, its stored content is the new baseline
- `titletabs.entries` builds the list, `ked.saveTabs` adds the current note, `ked.restoreTabs` builds the notes and loads the current one.
  `ked.restoreCurrent` runs after it: with no current file and no note it loads `editor▸file`, else the first tab, else it shows the menu
- `syncModes` calls `attach` on a mode that is already active: a parked tab has no state members of its own, `markd` needs `state.markd`

## spike

done: `titletabs` park and load, `ked.newTab` on `cmd+t`, `ked.loadTab` on `tab.load` from a bubble click,
one `titlefile` per tab right of filepos, its bg `theme.title.tabs`, titletabs only lays them out and draws them.
title draws when only tabs are there, an empty file shows as `untitled`. tests in `test/tabs.kode`

then: `shift+cmd+t` close, cycling, opening a parked file, `titletabs.isDirty` / `anyDirty`, the restart guard

then: the dirty dot, parked files that change, move or go away on disk

then: the session paths, restored tabs load lazily

then: shortened bubbles end in `…`

then: the cell rect of a sheet stays with the editor

then: openDiff in a diff tab (dropped with /ide, see plan/coco.md). `titletabs.active` holds the meta of the buffer in the editor

learned:
- the first keep list leaked `wrappable` into a fresh buffer, the wrap tests caught it
- `lines.changed` gets `belt.diffLines` from the old buffer to the new one

not tried yet:
- sheets: the rectree is in `s`, but `setRectree` / `delRectree` and `nodeCount` aren't swapped.
  the user found them working, except the cell rects piled up: `cellRectId` and `cellRectFg` went with the tab
  and were never hidden. they are screen state and stay on the live state now (`titletabs.keep`)
- novim visual and insert state of the old buffer stays on `novim`, `clearSegls` resets it on file loads
- a mode whose stop or start changes the text (markd) while a tab is loaded
- in kitty: whether `cmd+t` reaches ked, the hover, the click

## open

- first tab or the clicked slot for the parked buffer, the user leans to first
- which fields the restart can serialize, the immutable `s` and history are big
