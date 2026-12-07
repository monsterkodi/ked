# markd

markd hides the markup of markdown files and keeps its effect.
Move the cursor onto a line, or select it, to see the raw markdown.
Toggle it with `shift+alt+m`.

## Headings

The hashes and the blank after them disappear, the heading keeps its size.

### A third level heading
#### A fourth level heading
##### A fifth level heading

  ### An indented heading keeps its indent

### Headings with **bold** and `code`

## Emphasis

Text can be **bold**, *italic* or ***both at once***.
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
    * a nested bullet
    * written with stars, they get a star
        + a third level
        + written with plus signs
            - the fourth level starts over
- back at the top

1. ordered lists
2. stay as they are
    1. nested ones too

- [ ] todo boxes stay as they are
- [x] even when they are checked

## Quotes

> a quote has a bar in front of it
> > and a nested quote has two
>> no matter how the markers are spaced

## Code blocks

The fences disappear, the language name too,
and every language has its own background:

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

Three or more dashes, stars or underscores make a rule, each kind in its own color:

---

***

___

## Tables

A simple table, a header row, a delimiter row and body rows:

||
| name  | kind   | size |
|-------|--------|------|
| ked   | editor | 1200 |
| kode  | lang   | 900  |
| kolor | syntax | 300  |
||

A line of pipes above and an empty row below give the table a full frame:

||
| name  | kind   | size |
|-------|--------|------|
| ked   | editor | 1200 |
| kode  | lang   | 900  |
||

Alignment is set in the delimiter row: default, left, center and right:

||
| default | left    | center  | right   |
|---------|:--------|:-------:|--------:|
| a       | a       | a       | a       |
| longer  | longer  | longer  | longer  |
| the longest | the longest | the longest | the longest |
||

The pipes at the start and end of a row are optional:

name | kind
---- | ----
ked  | editor
kode | lang

The columns don't need to line up in the source, one dash per column is enough:

||
| a | b | c |
|-|-|-|
| one | two | three |
| a much longer cell | x | y |
||

Cells can hold inline markup:

||
| style     | example                       |
|-----------|-------------------------------|
| bold      | **bold** and __bold__         |
| italic    | *italic* and _italic_         |
| both      | ***both***                    |
| code      | `code` and ``code``           |
| strike    | ~~strike~~                    |
| underline | <u>underline</u>              |
| mixed     | **bold `code` inside** text   |
||

A pipe inside a cell has to be escaped, in code spans too:

||
| `expression` | _meaning_       |
|--------------|-----------------|
| `a \| b`     | a or b          |
| x \| y       | escaped pipe    |
| `a || b`     | broken by pipes |
||

Empty cells and rows with too few or too many cells:

||                          
| a   | b   | c   |         
|-----|-----|-----|         
|     | b   |     |         
| a   |     |               
| a   | b   | c   | d   |   
||                          

Wide characters and emoji:

||
| char | name   |
|------|--------|
| 🐈   | cat    |
| 漢字 | kanji  |
| ★    | star   |
| é    | accent |
||

Numbers look best right aligned:

                ||
                | item   |*count* |`price1` |
                |:-------|-------:|--------:|
                | apples |      3 |    1.20 |
                | pears  |     12 |   14.95 |
                | total  |     15 |   16.15 |
                ||

A single column:

||       
| list  |
|-------|
| one   |
| two   |
||       

A header without body rows:

only | a | header 
-----|---|--------

A long cell that is wider than the window, to see how the table wraps or gets cut off at the right edge of the screen:

||
| short | long |
|-------|------|
| a     | Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt adipiscing elit, sed do eiusmod tempor incididunt sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. |
| b     | ok   |
||

A table right after a paragraph line, without a blank line between them:

||
| a | b |
|---|---|
| 1 | 2 |
||

A line without pipes right after a table still belongs to the table:

a|b 
-|-
this line becomes a row
this line becomes a row too

A table ends at the first blank line.

Tables in other blocks, in a list and in a quote:

- a list item with a table:
  ||
  | a | b |
  |---|---|
  | 1 | 2 |
  ||
> a quote with a table:
>
> | a | b |
> |---|---|
> | 1 | 2 |

Not a table, the delimiter row is missing:

| a | b |
| 1 | 2 |

Not a table, the delimiter row has a different number of cells:

| a | b | c |
|---|---|
| 1 | 2 | 3 |
