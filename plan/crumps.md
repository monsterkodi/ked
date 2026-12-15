# crumps

`view/base/crumps.kode` merges `crumbs` (clickable dir segments) and a file `bubble`. Working name.

## api
- composition of one `crumbs` and one `bubble`, left aligned
- `set path {label ext dir}`, flags `omitDir` (file bubble only), `dirOnly` (dirs only), `padLast` (dirs fill the width), `fileStyle 'row'` (file type icon and dirtree colors), `limit`/`setLimit` (file name columns, shortened with `…`), `base` (directory the action paths resolve against)
- `setIcon 'front'|'file' text fg`: an icon before the dirs, or inside the file bubble behind the name (the title uses it for the dirty marker)
- color `rule` draws a rule over the rest of the row
- `want()`, `min()`, `used()`, `textWidth()`, `extraWidth()`, `fileText()`; `layout` drops leading dirs, then shortens the file name
- `setCursorCol` lights up the part below a text column, the mouse does the same by hovering
- actions: `'dir' path event`, `'file' path`, `'enter'|'leave' path {index cols}` for dirs; `index` is the real index even when leading dirs are dropped
- statics `partsOfPath`, `textForPath`, `bubbleCol` for rows of text that mimic the layout
- `bubble` accepts `item.spans` (colors by class spans) and `item.fgAt` (color per cell)

## users
- `differfile`, `searcherfile` (and `replacerfile`)
- `shelf` dir rows (`dirOnly`), file rows stay text
- differ history file rows (painted per visible row, no mouse)
- `quicky`, `browse`, `saveas` (`dirOnly` with `padLast`)
- `dircol` root crumbs (`dirOnly`)
- `title`: dirs and file bubble of the edited file, `titletabs`: one `omitDir` crumps per tab, `titlefile` is gone

## open
- `theme.crumbs` and `theme.dirtree.crumbs` are still used by the shelf, dircol and title overrides
- differfile's status colored bubble is commented out
- the file bubble emits no enter and leave
