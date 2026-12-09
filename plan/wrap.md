# wrap

soft wrap of long lines, without touching the immutable lines

## principle

from the user's point of view the editor behaves the same in wrapped and normal mode:
the rows of a wrapped line behave as if they were real lines.

cursor navigation, multicursors, search, selections and highlighting work on visual rows.
each cursor does what a single cursor would do, and a single cursor can move anywhere
in the visible cells, even where there is no text. a column of aligned cursors stays
visually intact while moving, in wrapped mode too.

### exceptions

- toggle comment, indent and join work on logical lines
- inserts reflow the wrapped line, text jumps between rows
- editing can change the relative shape of multicursors when their text reflows

## code

- `edit/act/wrap.kode` holds everything: layout, mapping, ranges, offsets, row moves, row selections, row move / duplicate
- it is bound to the state like the other act mixins
- `edit/tool/sue.kode` only keeps the `WRAP` marker code

## state

wrapping is not part of the undo history.
the immutable holds undoable state only. anything that changes with font size or cells size stays out of it.

- `state.wrap` lives on the state object, outside the immutable `s`
- it holds line ranges `ranges` and the mode `word` (default) or char
- the ranges follow every change of the lines, undo and redo included (`adjustWrap`)
- lines that replace a changed block inherit the wrap of the line they started from
- in the file the ranges are invisible sue markers: `wrapAreas` on save, `loadWrapAreas` on load
- `setup` in the test harness takes `wrap:true` or `wrap:[[a b]]` and `word:false`

## feature

wrapping is the editor feature `wrap`, it sets `state.wrappable`.

- `fileeditor` and the popo node editors have it, the sheet page never wraps
- without the feature the wrap keys do nothing and the mapping is the plain one

## keys

- `ctrl+w`      toggle wrap of the lines of the cursors and selections
- `alt+w`       toggle wrap of the whole buffer
- `ctrl+alt+w`  toggle word / char mode

## layout

- the wrap width is always `cells.cols`, the cursor margins are ignored
- a scaled line wraps at `cols / scale` into rows of its scale height
- partially scaled runs keep working in wrapped lines
- word wrap breaks after a blank, a word wider than the row breaks anywhere
- blanks hang: the blanks after a word stay at the end of its row, even past the edge, the next row starts with the next word
- in a fully wrapped buffer a cursor on or after a hanging blank is drawn at the edge, cell `cols`
- the leading blanks of a line are no break: if the first word doesn't fit after them, it breaks anywhere
- leading blanks wider than the row give a blank first row, that's accepted
- continuation rows are indented by `wrapIndent`: leading whitespace plus bullets, headings and comment markers, at most half the row
- a syntax class can force a row break: a run of the class `number index` (the line numbers of `index.noon`) always starts a row, `lineBreaks` collects them and `wrapStarts` takes them as `breaks`. leading blanks never break
- a markd table row with overflowing cells brings a `grid` in its shape: per cell the first grapheme and its col, the text range, the col and width of the column. `gridLayout` wraps every cell text in its column
- in a grid layout `starts` are chunks in line order, one per cell row, and `layout.grid` holds the screen row and col of every chunk. without a grid a chunk is a row
- chunk based: bol / eol, left / right across chunk ends, affinity, row selections and `nextRow` / `prevRow`. a cell row in a table behaves like a wrapped row
- screen row based: `wrapCell`, `wrapPos` (via `gridPos`, no virtual offsets), `lineRows`, up / down, drawing, the minimap. the minimap shows the leftmost chunk of every screen row
- lines with a grid never take part in row move and duplicate, the whole lines move
- the grid is only seen while no cursor is on the line, a cursor reveals the row and it wraps like any other line
- the layout of a line is cached per line array, keyed by cols, mode, indent and runs, never by the view

## mapping

nothing outside the mapping asks whether a line is wrapped.

- `[x li]` ↔ `[col row]` through `lineLayout`, `wrapCell` and `wrapPos`
- affinity: the end of row k and the start of row k+1 are the same logical position, `dy -1` puts it at the end of row k
- gaps: the empty cells right of a row, and the indent area of continuation rows
- a cursor in a gap is its logical position plus a virtual horizontal offset `dx`, negative in the indent area
- offsets belong to cursors, not positions: mutable cursors carry them as `[x y dx dy]`, `setCursors` strips them from the immutable
- they live in `cursorOffsets`, valid only while `s.cursors` is the identical array, so undo, redo and direct writes drop them
- a cursor without an offset that lands where an old cursor had one inherits it, so most code keeps working unchanged
- `[x y 0 0]` clears an offset explicitly
- cursors only merge when position and offset are equal, several cursors can share a gap

## free cursors

- a single cursor crosses soft wraps: right at a row end, or anywhere in its gap, goes to the text start of the next row
- left at the text start of a continuation row, in its indent or in a gap, goes to the end of the previous row
- on the last row of a line a single cursor behaves like on an unwrapped line
- the rules below are for several cursors, so their shape survives
- rows are infinite to the right: in partially wrapped mode right never stops, the view scrolls and all rows scroll with it
- in fully wrapped mode right stops at the cell `cols`, like on a sheet
- left stops at column 0 of a row, it walks through the indent area and never jumps to the previous row
- right on the last grapheme of a row moves to the end of that row, then into the gap
- up / down keep the screen column, only lines of different scale change it. a vertical move never scrolls horizontally
- `cursor.scaleAdjustCol` is ignored, scale adjustment is always on
- down on the last row stays, shift+down extends to the end of the buffer
- cmd+up / down add cursors by rows, with the same mapping as single cursor moves
- clicks keep the offset of the clicked cell, in popo node editors too
- `lineHeight` is the line scale times the number of rows, so the row prefix machinery stays as it is

## typing

- typing in a gap pads the row end with spaces up to the cursor, inserts there, and reflows
- typing at a row end or in a gap before a word adds a separating space after the typed text, so it stays where it was typed
- no separator when the typed text ends with a blank or contains a newline
- after typing, a cursor at the start of a continuation row stays at the end of the previous row
- typing in the indent area inserts at the start of the row text
- backspace and delete in gaps act on the logical position, that's accepted for now

## lines and selections

- bol / eol work on visual rows only, all bol and eol forms never leave the row
- bol on a continuation row goes to its text, then to the row start
- shift arrows select by rows, cmd+l / shift+cmd+l add and remove rows, triple click and cursor lines select rows
- a selection of whole rows gets the line colour (`isSpanRange`)
- copy without a selection copies the cursor rows, no artificial newline for a single row

## move and duplicate

- if any cursor or selection touches the first row of a line, an unwrapped line, or spans lines, the whole logical lines move
- otherwise the text of the rows swaps with the neighbour row, the blanks at the row ends stay in place
- down from the last row splits that row off into a line of its own, below the next line
- duplicate inserts the row text again after itself inside the line, separated by a space in word mode

## views

- gutter: the line number on the first row, `⮐` on the following rows
- gutter: the main cursor colour and the cursor colour go to the rows with cursors
- minimap: one image row per visual row, cursors, selections and highlights on their rows

## scrolling

- a fully wrapped buffer has no horizontal scrolling
- otherwise wrapped lines scroll horizontally with the rest and vanish to the left
- lines cut by the top or bottom edge are drawn row by row, the same rule for all multi row lines

## out of scope for now

- novim
- backspace and delete in gaps
- the row based count and sort commands in `select`
