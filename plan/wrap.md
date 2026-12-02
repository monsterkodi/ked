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

## state

wrapping is not part of the undo history.
the immutable holds undoable state only. anything that changes with font size or cells size stays out of it.

- `state.wrap` lives on the state object, outside the immutable `s`
- it holds line ranges: any subset of the lines, a single line up to the whole buffer
- it holds the mode: `word` (default) or `char`
- the ranges follow every change of the lines, undo and redo included (`sue.adjust`, `wrapLineIndex`)
- a range that ends on the last line stays open ended, so a fully wrapped buffer stays fully wrapped
- in the file the ranges are invisible sue markers: written by `ensue` on save, read by `desue` on load

## feature

wrapping is the editor feature `wrap`.

- `fileeditor` and the popo node editors (`act/popo.kode`) have it, the sheet page never wraps
- all other editors don't, later maybe multiline input fields
- without the feature the wrap keys do nothing and the mapping is the plain one

## keys

- `ctrl+w`      toggle wrap of the lines of the cursors and selections
- `alt+w`       toggle wrap of the whole buffer
- `ctrl+alt+w`  toggle word / char mode

## layout

- the wrap width is always `cells.cols`, the cursor margins are ignored
- a scaled line wraps at `cols / scale` into rows of its scale height
- partially scaled runs keep working in wrapped lines, unless that proves impossible
- word wrap breaks after a space, a word wider than the row breaks anywhere
- continuation rows are indented by `wrapIndent`: leading whitespace plus bullets, headings and comment markers, at most half the row
- the indent is optional: dropped if it gets in the way
- the layout of a line is cached per line array, keyed by cols, scale and mode, never by the view

## mapping

sue owns all mapping between logical positions and visual cells.
nothing outside the mapping asks whether a line is wrapped.

- `[x li]` ↔ `[col row]`, with the existing hooks `lineCell` `rowCol` `posInRow` `viewX`
- affinity: the end of row k and the start of row k+1 are the same logical position, sue decides which row a cursor is on
- gaps: the empty cells right of a row that is not the last, and the indent area of continuation rows
- a cursor in a gap is its logical position at the row end plus a virtual horizontal offset, managed by sue
- an offset of -1 encodes the affinity: the position is drawn at the end of the previous row
- the offsets live outside the immutable and are cleared on undo and redo, the logical cursors are always valid
- offsets belong to cursors, not positions: mutable cursors may carry them as `[x y dx dy]`, `setCursors` strips them from the immutable
- a cursor without an offset that lands where an old cursor had one inherits it, so most code keeps working unchanged
- `[x y 0 0]` clears an offset explicitly
- cursors only merge when position and offset are equal, several cursors can share a gap

## free cursors

- rows are infinite to the right: in partially wrapped mode right never stops, the view scrolls and all rows scroll with it
- in fully wrapped mode right stops at the cell `cols`, like on a sheet
- left stops at column 0 of a row, it never jumps to the previous row
- right on the last grapheme of a row moves to the end of that row, then into the gap
- up / down keep the screen column, only lines of different scale change it. a vertical move never scrolls horizontally
- `cursor.scaleAdjustCol` is ignored, scale adjustment is always on
- down on the last row stays, shift+down extends to the end of the buffer
- cmd+up / down add cursors by rows, with the same mapping as single cursor moves
- typing in a gap pads the row end with spaces up to the cursor, inserts there, and reflows. the cursor follows its text
- `lineHeight` is the line scale times the number of rows, so the row prefix machinery stays as it is

## lines and selections

- bol / eol work on visual rows only, all bol and eol forms never leave the row
- line selections select visual rows
- delete, duplicate and move up / down of rows inside a wrapped line work on the rows: delete and insert, then reflow
- fully selected wrapped lines move logically: they jump over other wrapped lines, they don't splice into them
- copy adds no artificial newlines

## scrolling

- a fully wrapped buffer has no horizontal scrolling
- otherwise wrapped lines scroll horizontally with the rest and vanish to the left
- lines cut by the top or bottom edge are drawn row by row, the same rule for all multi row lines

## views

- gutter: the line number on the first row, `⮐` on the following rows
- minimap: a 1:1 picture of the editor, it shows the visual rows

## out of scope for now

- novim

## steps

1. pure layout and mapping in sue: row starts, affinity, gaps, pos ↔ cell. tests, nothing drawn
2. `state.wrap`, ranges following line changes and undo, ensue / desue, the `wrap` feature, keys
3. `lineHeight`, `viewX`, hooks filled in, drawing row by row
4. cursor movement by rows, virtual offsets, multicursors
5. typing in gaps, reflow, cursor follow
6. bol / eol, line selections, delete / duplicate / move of rows
7. gutter `⮐`, minimap
8. wrap indent
