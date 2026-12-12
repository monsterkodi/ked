# markd

markdown files that read like normal text: the markup is hidden, its effect stays

## principle

markd is display only. the lines, the undo history, copy, search and save see the raw markdown.

a line is drawn as markd unless it contains a cursor or touches a selection.
a readonly editor reveals nothing, every line is drawn as markd.
revealed lines show the raw markdown, exactly as without markd.
highlights don't reveal, they are drawn on the visible graphemes of markd lines.

text and cursor columns jump when a line is revealed or hidden, that's expected.
a wrapped line can change its row count when it is revealed, the rows below move.

## hiding

nothing is removed from a line. a hidden grapheme keeps its index and gets zero cell width.

- `lineLayout` builds the cells of a markd line with zero width for the hidden graphemes
- every mapping goes through the layout, so cursors, mouse, highlights, selections and wrap stay correct without knowing about markd
- `drawLine` skips the hidden graphemes
- a cell that several graphemes share maps back to the first visible one
- some graphemes are drawn as another glyph of the same width, like `getChar` draws headers as `█`
- some get terminal attributes on top of their syntax color, through `cells.set_attr` and the sue flags
- blanks have no syntax class, inside a styled span they take the class of the grapheme before them (`fills`), so a strike or underline through a blank has the color of the span

## constructs

everything is read from the syntax classes kulur already gives, no second markdown parser.

- headings: `#` … `#####` and the blank after them are hidden, the line keeps its `h1` `h2` scale
- bold: the `**` delimiters are hidden, the text gets the bold attribute
- italic: the `*` delimiters are hidden, the text gets the italic attribute, `***` gives both
- code: the backticks are hidden, the text keeps its code color, `` `` `` pairs like `` ` ``
- delimiters are hidden in pairs: an opening run has no blank after it, a closing run no blank before it and the same length and char as an open run. unpaired runs like `2 * 3 * 4` or `a ** b` stay, even where kulur colors them
- `_it_`, `__bold__` and `___both___` work like the stars. kulur's `mdUnderscore` splits the `_` runs off the ends of a word into punct chunks: a leading run opens, a trailing run only closes and is only split off when it closes something. underscores inside a word like `snake_case_name` stay text
- the underscore spans have classes of their own, `bold under` and `italic under`, so the theme can tell them from the star spans. a `**` doesn't close a `__`
- strike: `~~text~~` hides the tildes and sets the strike attribute. kulur pairs them like stars as `strike`, `~~~` stays
- underline: `<u>text</u>` on one line hides the tags and sets the underline attribute, the `u` of a tag must have kulur's `keyword` class, so tags in code spans stay
- kulur closes a `***` after bold italic as italic first, and a blank line ends the bold, italic and code spans that are still open
- kulur pairs stars like markd: a run opens a span only with text right after it and closes one only with text right before it, so `2 * 3 * 4` and `a ** b` are plain punct
- kulur looks ahead before it opens a span: a star or tilde run opens only if a closing run follows in the paragraph, a backtick run only if a run of the same length follows on the same line. an unclosed `*word` or a lone backtick stays plain and can't bleed into the following lines
- the attributes are only set on markd lines, revealed lines look like without markd
- bullets: `-` and `+` are drawn as `•` `◦` `▪`, by the depth of the `li1-5` class, li4 and li5 start over. `*` is drawn as `★` at every depth
- ordered lists stay as they are
- todo boxes `[ ]` `[x]` stay as they are, the bullet before them too
- quotes: every `>` of the leading markers is drawn as `▎`, `> > a` gives `▎ ▎ a`, in the color of `punct quote marker`
- links: see plan/link.md, markd hides `[` and `](url)`, wraps the text with a kitty hyperlink for real schemes and answers `linkAt` for its lines
- rules: a line of three or more `-`, `*` or `_`, blanks between them allowed, is drawn as a rule of `─` across the whole row
- kulur's `mdRule` finds them and gives every chunk of the line `punct rule dash`, `punct rule star` or `punct rule under`, so they open no list or emphasis. markd draws the rule in the theme color of that class
- a `---` under a paragraph line is a rule too, setext headings are not handled

- code blocks: the lines from a ```` ``` ```` fence to the next bare ```` ``` ````, or to the end of the file, are a block. both fence lines are hidden from their backticks on, the language too, they show as rows of the block background. inside a block markd leaves the lines alone
- every row of a block gets the background `code <lang>` of the `markd` section in the theme, across the whole row, `code` when the language has no key. `javascript` `coffeescript` `bash` `shell` `python` `markdown` are mapped to their exts. the background stays on revealed lines
- `blocks` finds the fences with a scan of the lines, once per lines array

- tables: a header row, a delimiter row with as many cells, and the body rows up to the next blank line, quote or heading. `scanTable` finds them once per lines array and window width, tables in quotes stay raw
- the column widths come from the raw cell text, so a revealed row fits its cells. the spare width of the table, frames included, is snapped up to the next of 9 17 33 65 97 129 and shared evenly by the columns, the last ones get the remainder. a table that doesn't fit the window keeps its natural width
- the cells are aligned by the colons of the delimiter row, with one blank of padding on each side
- the padding is not hidden markup but extra cells: `pads` gives a grapheme cells before and after its glyph. a pipe takes the gap before it and the gap after it, so a cursor before a pipe sits after the cell text and a cursor after it at the start of the next cell text
- `drawTable` draws the frame over the row from `markd.frame` in the config, 4 rows of left fill inner right: top, cells, delimiter, bottom, `┌─┬┐│ ││├─┼┤└─┴┘`. the outer frame is drawn where the line or the header has an outer pipe, so rows without pipes get the frame of the header
- a table whose header has both outer pipes gets a horizontal frame on the blank or whitespace-only line right above the header and right below the last row. a blank line between two tables is the bottom frame of the first one
- a header with only empty cells is hidden, nothing is drawn on its row, and the delimiter row is drawn as the top frame. the line above the header is left alone
- the backgrounds are `table header` and `table row` of the `markd` theme section, the frame columns use `table frame` or the editor background, the frame glyphs `table line`
- a revealed header or body row keeps its place in the grid with its raw text, a revealed delimiter or frame line is raw. a revealed row with a cell wider than its column is raw
- cells beyond the header's count are hidden, missing cells are drawn empty
- a table whose lines are all wrapped and that is wider than the window fills the window: the widest column shrinks one cell at a time until the table fits. if a column would get narrower than 8 cells, the table keeps its natural width
- a row with overflowing cells gives `lineLayout` a `grid` in its shape, every cell text wraps inside its column, see plan/wrap.md. continuation rows of a cell are left aligned. a row whose last cell overflows hides its closing pipe. the frame is drawn on every screen row of the line

### later

html tags, `<!-- -->` comments, escapes like `\*`, `~~~` fences

## code

- `edit/mode/markd.kode`, a mode like the others in `edit/mode`
- on start it sets `state.markd` to itself, on stop it clears it. the state and draw ask `@markd?`, never the mode registry
- it is only in effect on lines whose `syntax.lineExt li` is `md`, in other files it is active but changes nothing.
  `lineExt` is the ext of the file unless the owner sets a function with `syntax.setLineExt` (the nutshell turns do).
  a line of another ext closes an open code block
- `markd.visibleText text` is the text of one line as markd shows it: hidden markup gone, bullet glyphs in place
- the per line result (hidden graphemes, glyphs, attributes) is cached per syntax diss of the line, like `getClasses`
- the revealed lines are the lines of the cursors and selections, `refresh` collects them again when `s.cursors` or `s.selections` is another array

## layout

- the `lineLayout` cache key includes whether the line is drawn as markd
- `cellPositionsForLine` takes the hidden graphemes along with the runs
- `wrapIndent` measures the skipped markers with the markd cells, a hidden `#` adds no indent
- the row cache is cleared when the set of revealed lines changes and the buffer has wrapped lines, `rowPrefix` refreshes markd first
- hidden graphemes have the same cell as the grapheme after them, `drawLine`, `drawHighlights` and `drawRange` skip them, `wrapPos` maps the cell to the visible one
- the minimap draws the raw lines

## navigation

- a click maps the cell through the markd layout, the cursor lands between the graphemes that were drawn there
- up and down keep the screen column, like they do for scaled lines: `rowStep` maps the column with the raw layout of the line it lands on, the line is revealed as soon as the cursor is there
- the lines a counted move steps over keep their markd rows, the line it lands on counts its raw rows
- page up and down keep x, which is the same screen column on two revealed lines

## feature

markd is the editor feature `markd`, the `fileeditor` has it. the popo node editors get it later.

- `shift+alt+m` toggles markd
- the config key `markd.autoStart` starts it for every editor with the feature
- while markd is in effect the gutter draws the plain line numbers in `gutter▸md fg` and the rows without a git, selection or mode background in `gutter▸md bg`. the rows of code blocks get the block background, git and selections override it. their line numbers are only drawn on lines with a cursor, selection or highlight. rule lines draw their rule across the gutter in the color of their rule class, on the gutter background of the line, a revealed rule line shows its number the gutter is filled with its background before the line numbers are drawn, so the rows below the last line and the rows of a scaled line cut at the bottom get it too
