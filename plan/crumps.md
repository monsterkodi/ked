# crumps

`view/base/crumps.kode` merges `crumbs` (clickable dir segments) and a file `bubble`. Working name.

## done
- `crumps`: composition of one `crumbs` and one `bubble`, left aligned, with
  - `set path {label}`, flags `omitDir` (file bubble only) and `dirOnly` (dirs only)
  - `base` resolves the paths of the actions, `fileStyle 'row'` adds the file type icon and colors like the dirtree
  - `setIcon 'front'|'file' text fg`: an icon before the dirs, or one inside the file bubble behind the name (dirty marker)
  - color `rule` draws a rule over the rest of the row
  - `want()`, `min()`, `used()`; `layout` drops leading dirs, then shortens the file name with `…`; `limit` caps the name
  - `setCursorCol` lights up the part below a text column, the mouse does the same
  - actions: `'dir' path event`, `'file' path`, `'enter'|'leave' path {index cols}` for dirs; `index` is the real index even when leading dirs are dropped
  - statics `partsOfPath`, `textForPath`, `bubbleCol` for rows of text that mimic the layout
- `bubble` accepts `item.spans` (colors by class spans) and `item.fgAt` (color per cell)
- pioneers: `differfile` (status colored bubble, root as base, pointer) and `searcherfile` (rule follows the selection, no more right alignment)

## next
- title: `crumbs` + `titlefile` become one crumps (dirty as file icon, `limit`, `fileStyle 'row'`, label for diff tabs, droop on `enter`)
- titletabs: bubble only crumps (`omitDir`)
- shelf rows: dirs `dirOnly`, files as crumps; existing look must stay
- differ history rows, quicky (above the list), dircol, browse, saveas
