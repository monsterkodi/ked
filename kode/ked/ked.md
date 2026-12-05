󠀡󠀰󠀰󠀱󠀱󠁛󠀴󠀲󠀬󠀭󠀱󠀬󠀱󠀵󠀱󠁝# KED

      crumbs  crumbs file infos novim status
    ┏━━━━━━━━┳━━━━┳━━━━┳━━━━┳━━━━┳━━━━┳━━━━━┓
    ┣━━━━━━━━╋━━━━┻━━━━┻━━━━┻━━━━┻━━┳━┻━━━━━┫
    ┃        ┃                      ┃       ┃
    ┃ dirtee ┃      fileeditor      ┃ funcs ┃
    ┃        ┃                      ┃       ┃
    ┃        ┃                      ┃       ┃
    ┃        ┃                      ┃       ┃
    ┃        ┃                      ┃       ┃
    ┃        ┃                      ┃       ┃
    ┃        ┃                      ┃       ┃
    ┗━━━━━━━━┻━━━━━━━━━━━━━━━━━━━━━━┻━━━━━━━┛

## Headless

The editor runs without a terminal:

```sh
node bin/ked -H <file>               # the screen is dumped as text
node bin/ked -H -C <file>            # the screen is dumped with its colors
printf 'cmd+o' | node bin/ked -H <file>
```

`-C` makes the dump carry the colors of the screen as terminal escape codes
instead of plain text. It only affects the dump, so it does nothing without
`-H`.

`-L` and `-T` imply `-H`.

`COLUMNS` and `LINES` set the size (80x24 without them). Nothing is written to
the terminal: the ttio keeps what would have been written.

Headless and terminal mode share one drawing path. A dump is the real frame,
read back through `kode/ked/view/screen/vterm.kode`, the same way a terminal
would show it. Visual changes are checked with such a dump, not only with unit
tests: the unit-test harness has no text sizing.

The screen is written out after every key of the script, so a script can be
followed step by step. Below each screen there is a state section:

```
<the screen>
=== shift+down
    [focus: editor] [modes: brckts filepos replex] [file: /tmp/x]
    cursor 0:1
    select 0:0-0:1
    images cursor 4:2
<the screen>
=== a
    [focus: editor] [modes: brckts filepos replex] [dirty] [undo 3] [file: /tmp/x]
    cursor 1:0
    images cursor 5:1
```

- `===` is followed by the label: the key that was sent.
- The tags show the focused view, the active modes, a pending `:` command,
  `dirty`, `undo n` / `redo n`, and the current file.
- After the tags:
  - `cursor` is the main cursor, and `select` the selections.
  - `rect` is the editor's cell rect.
  - in a sheet, `node` is the selected sheet node, and the node at the cursor
    if that is a different one.
  - `images` lists the named image boxes, like `cursor 27:1` or
    `scrollbar 16:1×3`.
  - `log` lines are what was logged.
- Empty parts are left out.

The cursor is drawn with kitty graphics, so it is not part of the text. It
shows up in `images`. A scaled cursor carries its height: `cursor 9:5 h6` is
placed at the top row of its band, 6 rows tall. This is the way to check
cursor scaling.

The console is captured: `console.log`, `warn` and `error` show up as `log`
lines below the dump they happened in, and no `ked.log` is written.

## Live

```sh
node bin/ked -L <file>
```

`-L` reads the keys live from the terminal (raw mode, kitty keyboard protocol).
Every draw writes its frame, like in terminal mode. The label
is the events since the last frame, or `redraw` for asynchronous ones. Never
clear the screen with `\x1b[2J` in the live output: kitty deletes image
placements on it.

To drive live mode without a terminal, run it inside `script` and pipe the keys
in (`ctrl+q`, `\x11`, quits):

```sh
(sleep 3; printf 'abc'; printf '\x11') | script -qfec "stty cols 100 rows 30; bin/ked -L -f FILE" /dev/null
```

The keyscripts are a list of key combos or text chunks:
`cmd+o shift+cmd+s cmd+down hello space world`.                            

`kode/ked/util/keyscript.kode` turns such a script into the bytes a terminal sends

## adjustViewForMainCursor

`state.adjustViewForMainCursor` (`edit/state.kode`) scrolls the view so that the main cursor is visible. It is never called by name from outside, except in two places listed below. Everything else gets there through `state.setCursors cursors opt`, which calls it with its own `opt`. Only `opt.adjust` is read.

`adjust` is a policy, a string or an object:

- `'move'` or `{policy:'move' mc:[x y]}`: a step of the cursor. It follows the direction from `mc` to the cursor, margins apply, at most one row per call. Without `mc` it acts as `jump`.
- `'jump'` or `{policy:'jump'}`: scroll only if the cursor is off screen or inside a margin, no step limit.
- `{policy:'jump' margin:false}`: the same, but only until the cursor is visible, margins are ignored.
- `'force'` or `{policy:'force' at:'top' offset:n}`: the cursor row goes to that edge, `offset` rows away. `at` is `'top'` (the default), `'bottom'` or `'center'`. `offset` defaults to the configured margin (`cursor.topOffset`, `cursor.bottomOffset`).
- `undefined` or `true`: `{policy:'jump' margin:false}`.
- `false`: the view is not touched.

The final clamps (`maxTopRow`, cursor row visible) apply to every policy, so `force` near the start or end of the buffer cannot be exact.

#### direct calls

- `setMain` (`act/main.kode`), when the main cursor switches to another cursor: `{policy:'move' mc}` with the previous main cursor.
- `editor.wrapLines` (`edit/editor.kode`), after wrap and unwrap: no adjust, so `jump` without margins.

#### through setCursors

- Typing, deleting, undo, mouse, `setMainCursor`, `moveMainCursor`, `singleCursor*` and every other `setCursors` without `adjust`: `jump` without margins.
- `moveCursors` with `up` `down` `left` `right` (`act/multi.kode`): `{policy:'move' mc}` with the main cursor before the move.
- `moveCursors` with any other direction (`eol` `bol` `bof` `eof` `ind`, words): the `opt.adjust` of the caller, else `'jump'`.
- Adding a cursor row above or below, extending selections by rows (`act/multi.kode`): `'jump'`.
- Wrap row selections (`act/wrap.kode`): `'jump'`.
- `setMainCursorAndSelect` (`act/main.kode`): `'jump'`.
- `filterchoice` and `finder` selecting an entry: `'jump'`.
- The funtree loaded, the current function entry: `'jump'`.
- Restoring the position of a file (`mode/filepos`), reload in `ked.loadFile`, `mapscr`: `false`.

#### goto.line

`post.emit 'goto.line' row col view` is handled by `fileeditor.onGotoLine`. It sets the main cursor to `[col row]`, `col` can be `'ind'` for the indent. What `view` does:

- `view` is an array `[x y]`: `state.setView view`, then `setCursors` without adjust, so `jump` without margins.
- `view` is a policy: it becomes the adjust of `setCursors`.
- No `view`: `'jump'`.

The emitters and the `view` they pass:

- Funtree return, `goto.func`, the previous and next function keys in `ked`, `gotoFuncOnLoad`: `'force'`.
- `jumpToIndexLine` for index.noon (`file.open` file line 'ind' view): `'force'`.
- The `filepos` history (`goBackward`, `goForward`, `swapPrevious`, via `file.open`): the stored `[x y]` view array.
- Any other `file.open` with a row and no view, like `jumpToWord`: none, so `'jump'`.
- Finder choice, macro goto line, sheetree: none, so `'jump'`.

`file.open path row col view` reaches `goto.line` through `ked.loadFile` and `mode.fileLoaded`, with `view` passed on unchanged.
