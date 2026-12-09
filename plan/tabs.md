# tabs

ked keeps several buffers open, one in the fileeditor and the others parked as tabs.
needed by the /ide openDiff, one tab per `tab_name`, see plan/mcp.md.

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
  the wiring `cells` `name` `listeners` `hasFocus` `allowedModes`,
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
- `shift+cmd+t` closes the active buffer, the most recently used tab moves in, a newFile if none is left
- a dirty buffer needs `shift+cmd+t` twice, the first one shows a message
- `ctrl+tab` and `ctrl+shift+tab` cycle the tabs, if kitty passes them through
- `cmd+w` stays the window close

## loading

- opening a file replaces the active buffer, as today. tabs only come from `cmd+t` and openDiff
- opening a file that is parked switches to its tab
- clicking a bubble loads that tab, the old buffer is parked as the first tab
- `cmd+t` parks the old buffer as the first tab too

## bubbles

- one bubble per parked tab, the active buffer has no bubble, it is the titlefile
- right of filepos, they shrink in `hbox_shrink` before the crumbs do
- too narrow: the first letters and a `+n`
- label: the file name, `untitled` for a newFile, a dot when dirty or changed on disk
- a themed background, a `theme.title.tabs` key

## disk

- the watcher keeps watching every parked file
- a clean tab reloads silently when it is loaded
- a dirty tab gets the marker on its bubble, nothing else

## restart and quit

- the execve restart keeps every tab, dirty ones and their history too, the way the session state goes
- a normal quit stores the paths of clean file tabs in the session
- quit warns about dirty tabs the way it does for the active buffer
- diff tabs are never stored

## spike

done: `titletabs` park and load, `ked.newTab` on `cmd+t`, `ked.loadTab` on `tab.load` from a bubble click,
one `titlefile` per tab right of filepos, its bg `theme.title.tabs`, titletabs only lays them out and draws them.
title draws when only tabs are there, an empty file shows as `untitled`. tests in `test/tabs.kode`

learned:
- the first keep list leaked `wrappable` into a fresh buffer, the wrap tests caught it
- `lines.changed` gets `belt.diffLines` from the old buffer to the new one

not tried yet:
- sheets: the rectree is in `s`, but `setRectree` / `delRectree` and `nodeCount` aren't swapped
- novim visual and insert state of the old buffer stays on `novim`, `clearSegls` resets it on file loads
- a mode whose stop or start changes the text (markd) while a tab is loaded
- in kitty: whether `cmd+t` reaches ked, the hover, the click

## open

- first tab or the clicked slot for the parked buffer, the user leans to first
- which fields the restart can serialize, the immutable `s` and history are big
