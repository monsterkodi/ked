# tool belt

#### edit▸tool▸belt

    collection of text editing functions
    
    belt          basics: ranges, postions, etc 
        ◆ cell            screen cell utilities
        ◆ diff            git diff output to patch data and the rows of the diff panes
        ◆ edit            complex text editing
        ◆ misc            completion, comments, etc
        ◆ pair            string delimiters and brackets
        ◆ salt            salter utilities
        ◆ sue             encoding of invisible sue areas
        ◆ text            string operations

#### rules
    
    - static, no state, no side-effects
    - operate on plain old data-structures only
    - don't modify arguments

#### glossary

||
| term         | shape         | meaning                                                                   |
|--------------|---------------|---------------------------------------------------------------------------|
| **range**    | [x1 y1 x2 y2] | x1 & x2 grapheme indices or cell cols, y1 & y2 lines or cell rows         |
| **span**     | [x1 y x2]     | as above for a single line or row                                         |
| **position** | [x y]         | text position: x grapheme index, y line index, independent of the view    |
| `word`       |               | word characters                                                           |
| `turd`       |               | non-whitespace and non-word-characters (punctuation)                      |
| `chunk`      |               | non-whitespace-characters (turd or word)                                  |
| *line*       |               | either a string or a grapheme list                                        |
| *lines*      |               | list of strings or grapheme lists (segls)                                 |
| **bol**      |               | begin of line                                                             |
| **eol**      |               | end of line                                                               |
| `ind_eol`    |               | indent or end of line                                                     |
| `ind_bol`    |               | indent or begin of line                                                   |
| *bof*        |               | begin of file                                                             |
| *eof*        |               | end of file                                                               |
| **bos**      |               | begin of selections                                                       |
| **eos**      |               | end of selections                                                         |
| `screen`     |               | the whole area of the terminal buffer, consists of cells                  |
| *cell*       | [col row]     | single terminal character slot, counted from the top left of the view     |
|              |               | - screen cell: counted from the top left of the terminal (event.cell)  |
|              |               | - eventCell is the cell of a mouse event, eventPos its text position   |
| **grid**     | [col row]     | text laid out in cells, not scrolled: cell = grid - view offset           |
|              |               | - col: cells from the line start, widths and scale counted             |
|              |               | - row: rows from the top, wrapped and scaled rows counted              |
|              |               | - pos ▸ layout ▸ grid ▸ scroll ▸ cell ▸ view offset ▸ screen cell      |
|              |               | - in a sheet grid and position coincide: one grapheme per cell         |
| *cells*      |               | 2-dimensional area of cells, list of rows                                 |
|              |               | - x y         offset in screen cells                                   |
|              |               | - cols rows   number of cells in x and y direction                     |
| **row**      |               | y coordinate, mostly used in the context of cells and lines               |
| **col**      |               | x coordinate, mostly used in the context of cells and strings             |
| `grapheme`   |               | string that is displayed as a single symbol but may occupy multiple cells |
| *width*      |               | how many cells a grapheme occupies                                        |
|              |               | - ascii:      always 1                                                 |
|              |               | - unicode:    between 1 and 2                                          |
| **length**   |               | number of graphemes for grapheme lists                                    |
|              |               | number of bytes for strings                                               |
| `list`       |               | array                                                                     |
||    
