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
- `sue.resolveLink target dir` turns a target into `{url}` or `{file row col}`, `followLink` only acts on it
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
- a header is the bare name, the file is found from the folder listing, `.kode` first
- self-contained in `index/indexlinks.kode`: it listens to `file.loaded` and puts the links into `s.sul`, so they are not saved, don't dirty the file and add no undo step. ked.kode only imports it
- the links arrive a few milliseconds after the load, when the folder listing is done
- kk rewrites the file, a reload builds the links again
- `jumpToIndexLine` and its special case in `jumpToWordAtCursor` are gone, cmd+enter follows the link like anywhere else

## following

one lookup for everything: `linkAt` finds the link at a position, in the shared editor state, so every editor has it. it looks at the sue link areas first, then asks markd if it is active.

- cmd+enter: if the main cursor is on a link, `jumpToWordAtCursor` follows the link, otherwise it jumps to the word as before
- cmd+click: the same for the clicked position
- the titlemsg shows the target while the main cursor is on a link

## hover

the base view (`view/base/view.kode`) owns hover, it gets every mouse move already (`?1003h`).
on a move it calls `updateLinkAtPos @hoverPos(event)`. `hoverPos` is the cell in the base view, the editor maps it to a text position. `linkAtPos` is empty in the base view, the editor answers with `state.linkAt` and returns right away when it has no sue areas.
with `feats.cursorLinks` the editor also calls `updateLinkAtPos` with the main cursor whenever the cursors are set.
other mouse events keep the hovered link, leaving the view drops it.
when the link under the mouse changes it calls three hooks, each with a default a subclass can override:

||
| hook          | default                                     |
|---------------|---------------------------------------------|
| `linkDecor`   | underline                                   |
| `linkPointer` | hand pointer, through `post.emit 'pointer'` |
| `linkHint`    | the target in the titlemsg                  |
||

- `linkDecor` stores the link in `linkDecorated`, the editor's draw underlines it with a temporary style area through `susan.drawArea` in the fixed color `link ul` of the theme, only while the link is still at its place
- loading a file drops the hovered link (`dropLink` on `file.loaded` in the fileeditor), so the hint goes as soon as the followed file opens
- `linkHint` shows the target without a timeout and takes it back with `message.clear`, which only clears the titlemsg if it still shows that text

how a link looks is up to the view: underlined, decorated differently, or not at all.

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
