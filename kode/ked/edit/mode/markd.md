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

- - -

***

___

The text after a rule looks like any other text.

Two dashes are not enough:

--
