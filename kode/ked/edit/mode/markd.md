# markd

markd hides the markup of markdown files and keeps its effect. `shift+alt+m` toggles it.

## Headings
### third level
 #### fourth level
      ##### fifth level

### `code` **bold** *italic* ***both*** __bold__ _italic_

## Emphasis

Text can be **bold**, *italic* or ***both***.
Inline `code` keeps its color, ``double backticks`` work too.
Styles **can contain *italic* text** and mix with `code` in one line.

Stars that don't pair up stay as they are:

2 * 3 * 4 is twelve, a ** b is not bold, and *this is not closed.

Underscores work too: <u>_italic_</u>, <u>__bold__</u> and <u>___both___</u>, in colors of their own,
but the underscores inside snake_case_names stay where they are.

Two tildes ~~strike text through~~ and the html tag <u>underlines it</u>.

## Lists

- a bullet
- another bullet with **bold** and *italic* text
    * a nested star
        + a nested box

1. ordered lists
2. stay as they are

- [ ] todo boxes stay as they are
- [x] even when they are checked
1. [x] numbered checkbox

## 󠀡󠀰󠀰󠀴󠀰󠁛󠀶󠀰󠀬󠀵󠀬󠀱󠀬󠀢󠁨󠁴󠁴󠁰󠀺󠀯󠀯󠁧󠁩󠁴󠁨󠁵󠁢󠀮󠁣󠁯󠁭󠀯󠁭󠁯󠁮󠁳󠁴󠁥󠁲󠁫󠁯󠁤󠁩󠀢󠁝Links

[monsterkodi](http://github.com/monsterkodi)
[file](file:///home/kodi/s/ked/readme.md)
/home/kodi/s/ked/󠀡󠀰󠀰󠀳󠀷󠁛󠀶󠀰󠀬󠀶󠀬󠀱󠀬󠀢󠀯󠁨󠁯󠁭󠁥󠀯󠁫󠁯󠁤󠁩󠀯󠁳󠀯󠁫󠁥󠁤󠀯󠁲󠁥󠁡󠁤󠁭󠁥󠀮󠁭󠁤󠀢󠁝readme.md
~/s/ked/kode/󠀡󠀰󠀰󠀳󠀱󠁛󠀶󠀰󠀬󠀴󠀬󠀱󠀬󠀢󠁾󠀯󠁳󠀯󠁫󠁥󠁤󠀯󠁫󠁯󠁤󠁥󠀯󠁫󠁯󠁤󠁥󠀮󠁭󠁤󠀢󠁝kode.md
## Quotes

> a quote has a bar in front of it
> > and a nested quote has two
>> no matter how the markers are spaced

## Code blocks

```kode
markd = (line) -> line.hide '**'
```

```js
const markd = line => line.hide('**')
```

```sh
ked markd.md
```

```
no language, the default background
```

## Rules

---

***

___

## Tables

A simple table, a header row, a delimiter row and body rows:

| list  |
|-------|
| one   |
| two   |


| a | b |
|---|---|
| 1 | 2 |

Empty cells and rows with too few or too many cells:

| a   | b   | c   |         
|-----|-----|-----|         
|     | b   |     |         
| a   |     |               
| a   | b   | c   | d   |   

Wide characters and emoji:

| char | name   |
|------|--------|
| 🐈   | cat    |
| 漢字 | kanji  |
| ★    | star   |
| é    | accent |

Alignement:

| centered    |*count* |`price1` |
|:-----------:|-------:|--------:|
| a           | 3      | 1.20    |
| _slightly_  | 12     | 14.95   |
| longer text | 15     | 16.15   |

Inline markup:

| style     | example                       |
|-----------|-------------------------------|
| bold      | **bold** and __bold__         |
| italic    | *italic* and _italic_         |
| both      | ***both***                    |
| code      | `code` and ``code``           |
| strike    | ~~strike~~                    |
| underline | <u>underline</u>              |
| mixed     | **bold `code` inside** text   |

The columns don't need to line up in the source:

| a | b | c |
|-|-|-|
| one | two | three |
| a much longer cell | x | y |

The pipes at the start and end of a row are optional:

name | kind
---- | ----
ked  | editor
kode | lang

A header without body rows:

only | a | header 
-----|---|--------

A long cell that is wider than the window, to see how the table wraps or gets cut off at the right edge of the screen:

| short | long |
|-------|------|
| a     | Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt adipiscing elit, sed do eiusmod tempor incididunt sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. |
| b     | ok   |


| short | long |short|
|-------|------|-|
| a     | Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt adipiscing elit, sed do eiusmod tempor incididunt sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. | tiny |
| b     | ok   ||


Several long columns wrap side by side, each inside its own column:

| term     | description | example | notes |
|----------|:------------|--------:|:-----:|
| wrap     | soft wrap of long lines, without touching the immutable lines, so the file on disk keeps one line per paragraph | `alt+w` toggles the wrap of the whole buffer, `ctrl+w` only the lines of the cursors and selections | the wrap width is always the width of the window, the cursor margins are ignored |
| markd    | hides the **markup** of markdown files and keeps its *effect* | `shift+alt+m` | short |
| grid     | every cell of a table row wraps in its own column, the row grows to the height of its tallest cell | | the frame is drawn on every screen row of the table row, ~~nothing~~ is cut off |


|lines right after a table still belong to the table| 
|-|
this line becomes a row
this line becomes a row too

||||
|-|-|-|
|headerless|table|row|
|another|table|row|


- a list item with a table:

  | a | b |
  |---|---|
  | 1 | 2 |

> a quote with a table:
>
> | a | b |
> |---|---|
> | 1 | 2 |

