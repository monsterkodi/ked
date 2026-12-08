# link

links everywhere: a target attached to a piece of text, followed with cmd+enter or cmd+click

## storage

a link is a sue area, the target is its only data:

    [60, cols, lines, target]

`sue.LINK` is 60. it is a box like the styles, edits stretch and cut it, it can span wrapped rows.
sue stores what a link points to, never how it looks. sue links are saved with the file, md files included.

## targets

the scheme decides what following a link does:

- `file://` urls are local paths, decoded, they open in ked
- every other url with a scheme and `mailto:` open with `xdg-open`
- `sue.resolveLink target dir` turns a target into `{url}` or `{file row col}`, `links.openLinkTarget` only acts on it
- a file path, relative to the file the link is in, with an optional `:line:col`, opens in ked
- `#heading` jumps to the heading in the same file

## markdown

`[text](url)` is markd's business only, it never becomes a sue link.

- without markd the url is on screen and kitty finds it on its own
- markd hides `[` and `](url)` like the other markup
- kulur classes `[text](url)`, links inside code spans and blocks are not classed as links
- markd wraps the visible text of a link with a kitty hyperlink (OSC 8) when it draws the line, only for real schemes (`http` `https` `mailto`). a relative path is no URI, kitty would hand it to another program
- kitty opens them with shift+click, a plain click goes to ked since ked grabs the mouse
- markd answers `linkAt` for its lines from the kulur classes, so cmd+enter, cmd+click and hover work on markd links too, paths included

## index.noon

the first use: links into the sources from the folder index.

- every entry `227 name args` gets a sue link to its line in the source file, `complete.kode:227`
- every file header gets a link to the top of its file
- a header is the bare name of a `.kode` file next to the index, `knrd` only indexes those. the file is `name.kode`, derived from the index text itself, no folder listing and no check that it exists
- an entry outside a section gets no link: before the first header, or after a blank line
- the links mode (`edit/mode/links.kode`) builds them in `textLoaded` and puts them into `s.sul`, so they are not saved, don't dirty the file and add no undo step
- `textLoaded` runs after every load, a reload after a save included, so the links are built again each time and appear with the load
- offsets of the regex matches are string offsets, `belt.segiForCodeunitIndex` turns them into grapheme positions
- cmd+enter follows the link like anywhere else
- the position right behind a sue link counts as inside, for cursor and mouse alike: a cursor is drawn at the left edge of its cell, so it looks attached to the text, and typing there extends the link. `s.sul` links don't have this
- in a wrapped line, a position outside of every link belongs to the link on the same wrapped row: the blanks behind an entry, the empty cells right of a row, the indent of a continuation row. `linkAt` takes `[x y dx dy]` for that, the offset says on which row a position at a row end sits. hover, press and the cursor pass their offsets along. only the `sul` links have this fallback

## following

one lookup for everything: `linkAt` finds the link at a position, in the shared editor state, so every editor has it. it looks at the sue link areas first, then asks markd if it is active.

the links mode acts on it, an editor without the mode follows no links:

- cmd+enter and ctrl+enter: `links.handleKey` follows the link under the main cursor, otherwise the key stays unhandled and `jumpToWordAtCursor` jumps to the word as before
- cmd+click and ctrl+click: `mode.mousePress` asks the modes, `links.mousePress` follows the link at the clicked position, otherwise the editor jumps to the word
- the titlemsg shows the target while the main cursor is on a link

## preview

sue links get a background (`link.bg` of the theme) even without hover or cursor, `s.sul` links (index.noon) don't.

- `susan.draw` paints them before all other areas, so sue colors on the same text win, and highlights and selections are drawn later and win too
- only while the links mode is active and the config `links.preview` is not false (default true), checked on every draw
- the hover underline is drawn on top by the links mode

## hover

the links mode owns the hover state and all the feedback, the base view and the editor have no link code. the editor only passes events on to the modes.

the mode learns about the editor through these callbacks:

||
| callback                   | when                                                        |
|----------------------------|-------------------------------------------------------------|
| `mouseHover pos`           | a mouse move inside the editor, `pos` is a text position    |
| `mouseHover`               | the mouse is not over the editor, drops the link            |
| `cursorsSet`               | the cursors changed, looks at the main cursor               |
| `textLoaded file`          | a text was loaded, a reload included                        |
| `sueChanged`               | the sue areas changed: paste, clear, undo, redo, looks at the main cursor |
| `postDraw`                 | the editor finished drawing, the underline is drawn here    |
| `mousePress pos event`     | a press, cmd or ctrl follows the link                       |
| `handleKey key event`      | a key, cmd+enter and ctrl+enter follow the link             |
||

`editor.handleHover` calls `mode.mouseHover`, `linkAtPos` returns right away when the state has no sue or sul areas. other mouse events keep the hovered link.
when the link under the mouse or the cursor changes, `setLink` sets `hoverLink` and `decorated`, asks for a redraw and updates the pointer and the hint:

- the pointer is the hand for a link, otherwise the pointer type of the editor. `mouseHover` updates it on every move, also when the link didn't change
- the underline is drawn by `postDraw` with a temporary style area through `susan.drawArea` in the fixed color `link ul` of the theme, only while the link is still at its place
- `textLoaded` drops the hovered link and looks at the main cursor again, so the hint goes as soon as a followed file opens and is back after a save
- the hint shows the target without a timeout and takes it back with `message.clear`, which only clears the titlemsg if it still shows that text
- stopping the mode drops the link

how a link looks is up to the mode.

## creating and editing

- pasting a url or path over a selection makes the selection a sue link, in every file type. the text stays, one undo step, saved with the file
- `sue.linkTarget` decides what is a target: a url with a scheme or `mailto:`, a path starting with `/` `~/` `./` `../`, a relative path with a `/` and a file extension, or `file.ext:line[:col]`. one line, no blanks
- the selected text must not be a target itself, so pasting a new url over an old one still replaces the text
- every selected line gets its own link, an older link in the selection is cut first
- novim's `p` doesn't link yet
- `shift+alt+c` (clearDecoration) removes links with the other sue decoration: a selection cuts the links inside it, a cursor without a selection removes the whole link it is on. links in `s.sul` (index.noon) are not touched
- editing a link's target: not yet

## copy

- inside ked copied text keeps its link payloads
- the system clipboard gets plain text

## not now

- bare urls like `https://…`: kitty handles them on its own
- kitty hyperlinks for sue links: a later screen option could wrap external sue targets with them too
- reference links `[text][ref]` and autolinks `<url>`
