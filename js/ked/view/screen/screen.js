var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var attrCodes, NONE, sameColor, screen

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import color from "../../theme/color.js"

import belt from "../../edit/tool/belt.js"

NONE = Object.freeze([])

screen = (function ()
{
    screen["MAIN_MARK"] = '\x1b[4:1m'
    screen["MULTI_MARK"] = '\x1b[4:5m'
    screen["SELECT_MARK"] = '\x1b[7;4:3m'
    screen["HILGHT_MARK"] = '\x1b[7;4:4m'
    screen["END_MARK"] = '\x1b[0m'
    screen["BLOCK_MARK"] = '·'
    function screen (t)
    {
        this.t = t
    
        this["renderString"] = this["renderString"].bind(this)
        this["render"] = this["render"].bind(this)
        this["set_mark"] = this["set_mark"].bind(this)
        this["textColored"] = this["textColored"].bind(this)
        this["textMarked"] = this["textMarked"].bind(this)
        this["dumpChar"] = this["dumpChar"].bind(this)
        this["text"] = this["text"].bind(this)
        this["row"] = this["row"].bind(this)
        this["get_bg"] = this["get_bg"].bind(this)
        this["get_fg"] = this["get_fg"].bind(this)
        this["get_char"] = this["get_char"].bind(this)
        this["fill_bg"] = this["fill_bg"].bind(this)
        this["get_attr"] = this["get_attr"].bind(this)
        this["set_attr"] = this["set_attr"].bind(this)
        this["set_fg_bg"] = this["set_fg_bg"].bind(this)
        this["set_fg"] = this["set_fg"].bind(this)
        this["set_bg"] = this["set_bg"].bind(this)
        this["set_ch_fg"] = this["set_ch_fg"].bind(this)
        this["set_char"] = this["set_char"].bind(this)
        this["set"] = this["set"].bind(this)
        this["erase_blocks"] = this["erase_blocks"].bind(this)
        this["erase_scaled"] = this["erase_scaled"].bind(this)
        this["blockAt"] = this["blockAt"].bind(this)
        this["hasBlockIn"] = this["hasBlockIn"].bind(this)
        this["isBlock"] = this["isBlock"].bind(this)
        this["markBlock"] = this["markBlock"].bind(this)
        this["clearBlock"] = this["clearBlock"].bind(this)
        this["clearBlocksIn"] = this["clearBlocksIn"].bind(this)
        this["add_scaled"] = this["add_scaled"].bind(this)
        this["addRun"] = this["addRun"].bind(this)
        this["add"] = this["add"].bind(this)
        this["init"] = this["init"].bind(this)
        this.init()
    }

    screen.prototype["init"] = function ()
    {
        var cell, cols, line, rows

        rows = this.t.rows()
        cols = this.t.cols()
        if (this.c && rows === this.rows && cols === this.cols)
        {
            var list = _k_.list(this.c)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                line = list[_a_]
                var list1 = _k_.list(line)
                for (var _b_ = 0; _b_ < list1.length; _b_++)
                {
                    cell = list1[_b_]
                    cell.char = ' '
                    cell.fg = NONE
                    cell.bg = NONE
                    cell.attr = null
                    cell.ul = null
                    cell.block = null
                    cell.mark = undefined
                }
            }
        }
        else
        {
            this.rows = rows
            this.cols = cols
            this.c = belt.matrix(cols,rows,function ()
            {
                return {char:' ',fg:NONE,bg:NONE,attr:null,ul:null,block:null,mark:undefined}
            })
        }
        this.frameRuns = []
        this.frameBlocks = []
        return this.eraseRects = []
    }

    screen.prototype["add"] = function (x, y, char, fg, bg)
    {
        var w

        w = kseg.segWidth(char)
        if (w > 1)
        {
            if (char.length > 4)
            {
                char = '\x1b]66;w=2;' + char + '\x07'
            }
            this.set(x,y,char,fg,bg)
            this.set(x + 1,y,null,fg,bg)
            return 2
        }
        else
        {
            this.set(x,y,char,fg,bg)
            return 1
        }
    }

    screen.prototype["addRun"] = function (x, y, scale, w)
    {
        var run, _61_19_

        this.frameRuns = ((_61_19_=this.frameRuns) != null ? _61_19_ : [])
        if (run = this.frameRuns.slice(-1)[0])
        {
            if (run[1] === y && run[2] === scale && run[0] + run[3] * scale === x)
            {
                run[3] = run[3] + w
                return
            }
        }
        return this.frameRuns.push([x,y,scale,w])
    }

    screen.prototype["scaled_char"] = function (char, scale, width)
    {
        return `\x1b]66;s=${scale}:w=${width};${char}\x07`
    }

    screen.prototype["add_scaled"] = function (x, y, char, fg, bg, scale, line = null)
    {
        var i, j, w, _83_25_

        if (scale <= 1)
        {
            return this.add(x,y,char,fg,bg)
        }
        w = _k_.max(1,kseg.segWidth(char))
        if (this.t.textSizing)
        {
            this.clearBlocksIn(x,y,scale * w,scale)
        }
        if (this.t.textSizing)
        {
            char = this.scaled_char(char,scale,w)
            this.addRun(x,y,scale,w)
            this.frameBlocks = ((_83_25_=this.frameBlocks) != null ? _83_25_ : [])
            this.frameBlocks.push([x,y,scale,w])
        }
        this.set(x,y,char,fg,bg)
        for (j = 0; j < scale; j++)
        {
            for (i = 0; i < scale * w; i++)
            {
                if (i || j)
                {
                    if (j > 0 && i === 0 && this.t.textSizing)
                    {
                        this.set(x + i,y + j,`\x1b[${scale * w}C`,null,null)
                    }
                    else
                    {
                        this.set(x + i,y + j,null,null,null)
                    }
                }
            }
        }
        if (this.t.textSizing)
        {
            this.markBlock(x,y,scale,w,line)
        }
        return scale * w
    }

    screen.prototype["clearBlocksIn"] = function (x, y, cols, rows)
    {
        var block, c, r

        for (r = _k_.max(0,y); r < _k_.min(this.rows,y + rows); r++)
        {
            for (c = _k_.max(0,x); c < _k_.min(this.cols,x + cols); c++)
            {
                if (block = this.c[r][c].block)
                {
                    this.clearBlock(block)
                }
            }
        }
    }

    screen.prototype["clearBlock"] = function (block)
    {
        var bx, by, c, cell, r, scale, w, _118_37_

        ;[bx,by,scale,w] = block
        for (r = _k_.max(0,by); r < _k_.min(this.rows,by + scale); r++)
        {
            for (c = _k_.max(0,bx); c < _k_.min(this.cols,bx + scale * w); c++)
            {
                cell = this.c[r][c]
                if (cell.block === block)
                {
                    cell.char = ' '
                    cell.block = null
                }
            }
        }
        return this.frameBlocks = (((_118_37_=this.frameBlocks) != null ? _118_37_ : [])).filter(function (b)
        {
            return !(b[0] === bx && b[1] === by)
        })
    }

    screen.prototype["markBlock"] = function (x, y, scale, w, line)
    {
        var block, c, r

        block = [x,y,scale,w,line]
        for (r = _k_.max(0,y); r < _k_.min(this.rows,y + scale); r++)
        {
            for (c = _k_.max(0,x); c < _k_.min(this.cols,x + scale * w); c++)
            {
                this.c[r][c].block = block
            }
        }
    }

    screen.prototype["isBlock"] = function (x, y)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            return !_k_.empty(this.c[y][x].block)
        }
        return false
    }

    screen.prototype["hasBlockIn"] = function (x1, x2, y)
    {
        var block, bx, by, scale, w

        var list = _k_.list(this.frameBlocks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            block = list[_a_]
            ;[bx,by,scale,w] = block
            if (by <= y && y < by + scale && bx <= x2 && bx + scale * w - 1 >= x1)
            {
                return true
            }
        }
        return false
    }

    screen.prototype["blockAt"] = function (x, y)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            return this.c[y][x].block
        }
        return null
    }

    screen.prototype["erase_scaled"] = function (x1, y1, x2, y2, bg = null)
    {
        var x, y, _158_20_

        x1 = _k_.max(0,x1)
        y1 = _k_.max(0,y1)
        x2 = _k_.min(this.cols - 1,x2)
        y2 = _k_.min(this.rows - 1,y2)
        if (x1 > x2 || y1 > y2)
        {
            return
        }
        this.eraseRects = ((_158_20_=this.eraseRects) != null ? _158_20_ : [])
        this.eraseRects.push([x1,y1,x2,y2])
        post.emit('screen.erased',[x1,y1,x2,y2])
        for (y = y1; y <= y2; y++)
        {
            for (x = x1; x <= x2; x++)
            {
                this.c[y][x].char = ' '
                if ((bg != null))
                {
                    this.c[y][x].bg = bg
                }
                this.c[y][x].block = null
            }
        }
        return this.erase_blocks(x1,y1,x2,y2,false)
    }

    screen.prototype["erase_blocks"] = function (x1, y1, x2, y2, drop = true)
    {
        var block, bx, by, kept, scale, w, xx, yy, _175_34_

        kept = []
        var list = ((_175_34_=this.frameBlocks) != null ? _175_34_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            block = list[_a_]
            ;[bx,by,scale,w] = block
            if (bx <= x2 && bx + scale * w - 1 >= x1 && by <= y2 && by + scale - 1 >= y1)
            {
                for (yy = by; yy <= _k_.min(this.rows - 1,by + scale - 1); yy++)
                {
                    for (xx = bx; xx <= _k_.min(this.cols - 1,bx + scale * w - 1); xx++)
                    {
                        this.c[yy][xx].char = ' '
                        this.c[yy][xx].block = null
                    }
                }
                if (drop)
                {
                    continue
                }
            }
            kept.push(block)
        }
        return this.frameBlocks = kept
    }

    screen.prototype["set"] = function (x, y, char, fg, bg)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            this.c[y][x].char = char
            this.c[y][x].fg = (fg != null ? fg : NONE)
            this.c[y][x].bg = (bg != null ? bg : NONE)
            return this.c[y][x].block = null
        }
    }

    screen.prototype["set_char"] = function (x, y, char)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            this.c[y][x].char = char
            return this.c[y][x].block = null
        }
    }

    screen.prototype["set_ch_fg"] = function (x, y, char, fg)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            this.c[y][x].char = char
            this.c[y][x].fg = fg
            return this.c[y][x].block = null
        }
    }

    screen.prototype["set_bg"] = function (x, y, bg)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            if (this.c[y][x])
            {
                return this.c[y][x].bg = bg
            }
        }
    }

    screen.prototype["set_fg"] = function (x, y, fg)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            return this.c[y][x].fg = fg
        }
    }

    screen.prototype["set_fg_bg"] = function (x, y, fg, bg)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            this.c[y][x].fg = fg
            return this.c[y][x].bg = bg
        }
    }

    screen.prototype["set_attr"] = function (x, y, attr, ul)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            this.c[y][x].attr = attr
            return this.c[y][x].ul = ul
        }
    }

    screen.prototype["get_attr"] = function (x, y)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            return [this.c[y][x].attr,this.c[y][x].ul]
        }
        return [null,null]
    }

    screen.prototype["fill_bg"] = function (bg)
    {
        var cell, row

        var list = _k_.list(this.c)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            var list1 = _k_.list(row)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                cell = list1[_b_]
                cell.bg = bg
            }
        }
    }

    screen.prototype["get_char"] = function (x, y)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            return this.c[y][x].char
        }
        return ''
    }

    screen.prototype["get_fg"] = function (x, y)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            return this.c[y][x].fg
        }
        return []
    }

    screen.prototype["get_bg"] = function (x, y)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            return this.c[y][x].bg
        }
        return []
    }

    screen.prototype["row"] = function (y)
    {
        var line, x

        line = ''
        for (x = 0; x < this.cols; x++)
        {
            line += this.dumpChar(x,y)
        }
        return line.replace(/\s+$/,'')
    }

    screen.prototype["text"] = function ()
    {
        var lines, y

        lines = []
        for (y = 0; y < this.rows; y++)
        {
            lines.push(this.row(y))
        }
        return lines
    }

    screen.prototype["dumpChar"] = function (x, y)
    {
        var block, cell, _287_25_

        cell = this.c[y][x]
        if (block = cell.block)
        {
            if (x !== block[0] || y !== block[1])
            {
                return screen.BLOCK_MARK
            }
            return (((_287_25_=cell.char) != null ? _287_25_ : '')).replace(/^\x1b\]66;[^;]*;/,'').replace(/\x07$/,'')
        }
        return (!_k_.empty((cell.char)) ? cell.char : ' ')
    }

    screen.prototype["textMarked"] = function ()
    {
        var ch, line, lines, mark, x, y

        lines = []
        for (y = 0; y < this.rows; y++)
        {
            line = ''
            for (x = 0; x < this.cols; x++)
            {
                ch = this.dumpChar(x,y)
                if (mark = this.c[y][x].mark)
                {
                    switch (mark)
                    {
                        case 'selection':
                            line += screen.SELECT_MARK
                            break
                        case 'highlight':
                            line += screen.HILGHT_MARK
                            break
                        case 'main':
                            line += screen.MAIN_MARK
                            break
                        default:
                            line += screen.MULTI_MARK
                    }

                    line += ch + screen.END_MARK
                }
                else
                {
                    line += ch
                }
            }
            lines.push(line.replace(/\s+$/,''))
        }
        return lines
    }

    screen.prototype["textColored"] = function ()
    {
        var bg, cell, ch, fg, line, lines, mark, pattr, pbg, pfg, pul, x, y

        lines = []
        for (y = 0; y < this.rows; y++)
        {
            line = ''
            pbg = ''
            pfg = ''
            pattr = null
            pul = null
            for (x = 0; x < this.cols; x++)
            {
                cell = this.c[y][x]
                ch = this.dumpChar(x,y)
                if (cell.attr !== pattr || cell.ul !== pul)
                {
                    line += screen.END_MARK
                    pattr = cell.attr
                    pul = cell.ul
                    pbg = ''
                    pfg = ''
                    line += attrCodes(cell.attr,cell.ul)
                }
                bg = color.bg_rgb(cell.bg)
                if (bg !== pbg)
                {
                    line += bg
                    pbg = bg
                }
                fg = color.fg_rgb(cell.fg)
                if (fg !== pfg)
                {
                    line += fg
                    pfg = fg
                }
                if (mark = cell.mark)
                {
                    switch (mark)
                    {
                        case 'selection':
                            line += screen.SELECT_MARK
                            break
                        case 'highlight':
                            line += screen.HILGHT_MARK
                            break
                        case 'main':
                            line += screen.MAIN_MARK
                            break
                        default:
                            line += screen.MULTI_MARK
                    }

                    line += ch + screen.END_MARK
                    pbg = ''
                    pfg = ''
                }
                else
                {
                    line += ch
                }
            }
            lines.push(line + screen.END_MARK)
        }
        return lines
    }

    screen.prototype["set_mark"] = function (x, y, kind)
    {
        if ((0 <= x && x < this.cols) && (0 <= y && y < this.rows))
        {
            return this.c[y][x].mark = kind
        }
    }

    screen.prototype["render"] = function ()
    {
        var frame

        frame = this.renderString()
        this.lastFrame = {bytes:frame,cols:this.cols,rows:this.rows}
        return this.t.write(frame)
    }

    screen.prototype["renderString"] = function ()
    {
        var attr, bg, bgc, bx, by, char, fg, fgc, pattr, pbg, pbgc, pfg, pfgc, pul, r, s, scale, ul, width, x, x1, x2, y, y1, y2, _389_45_, _393_41_, _397_33_

        s = ''
        pbg = ''
        pfg = ''
        pbgc = undefined
        pfgc = undefined
        pattr = null
        pul = null
        var list = ((_389_45_=this.lastRuns) != null ? _389_45_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            bx = list[_a_][0]
            by = list[_a_][1]
            scale = list[_a_][2]
            width = list[_a_][3]
            for (r = by; r < by + scale; r++)
            {
                s += `\x1b[${r + 1};${bx + 1}H\x1b[${width * scale}X`
            }
        }
        var list1 = ((_393_41_=this.eraseRects) != null ? _393_41_ : [])
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            x1 = list1[_b_][0]
            y1 = list1[_b_][1]
            x2 = list1[_b_][2]
            y2 = list1[_b_][3]
            for (r = y1; r <= y2; r++)
            {
                s += `\x1b[${r + 1};${x1 + 1}H\x1b[${x2 - x1 + 1}X`
            }
        }
        this.lastRuns = ((_397_33_=this.frameRuns) != null ? _397_33_ : [])
        this.frameRuns = []
        this.frameBlocks = []
        this.eraseRects = []
        s += '\x1b[H'
        for (y = 0; y < this.rows; y++)
        {
            for (x = 0; x < this.cols; x++)
            {
                char = this.c[y][x].char
                if (char === null)
                {
                    continue
                }
                attr = this.c[y][x].attr
                ul = this.c[y][x].ul
                if (attr !== pattr || ul !== pul)
                {
                    s += '\x1b[0m'
                    pattr = attr
                    pul = ul
                    pbg = ''
                    pfg = ''
                    pbgc = undefined
                    pfgc = undefined
                    s += attrCodes(attr,ul)
                }
                bgc = this.c[y][x].bg
                if (pbgc === undefined || !sameColor(bgc,pbgc))
                {
                    bg = color.bg_rgb(bgc)
                    if (bg !== pbg)
                    {
                        s += bg
                        pbg = bg
                    }
                    pbgc = bgc
                }
                fgc = this.c[y][x].fg
                if (pfgc === undefined || !sameColor(fgc,pfgc))
                {
                    fg = color.fg_rgb(fgc)
                    if (fg !== pfg)
                    {
                        s += fg
                        pfg = fg
                    }
                    pfgc = fgc
                }
                s += char
            }
            if (y !== this.rows - 1)
            {
                s += '\n'
            }
        }
        return s
    }

    return screen
})()


sameColor = function (a, b)
{
    var ea, eb

    if (a === b)
    {
        return true
    }
    ea = !(a != null) || a.length === 0
    eb = !(b != null) || b.length === 0
    if (ea || eb)
    {
        return ea && eb
    }
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2]
}

attrCodes = function (attr, ul)
{
    var codes

    codes = ''
    if (!_k_.empty(attr) && !_k_.empty(attr))
    {
        if (attr.includes('b'))
        {
            codes += '\x1b[1m'
        }
        if (attr.includes('i'))
        {
            codes += '\x1b[3m'
        }
        if (attr.includes('u'))
        {
            codes += '\x1b[4m'
        }
        if (attr.includes('~'))
        {
            codes += '\x1b[4:3m'
        }
        if (attr.includes('s'))
        {
            codes += '\x1b[9m'
        }
    }
    if (!_k_.empty(ul))
    {
        codes += `\x1b[58:2::${ul[0]}:${ul[1]}:${ul[2]}m`
    }
    return codes
}
export default screen;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyZWVuLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3NjcmVlbi9zY3JlZW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLOztPQUNMLFlBQVo7O09BQ1ksV0FBUDs7QUFFZixPQUFPLE9BQU87O0FBRWIsVUFBRDs7SUFHSSxRQUFDLGNBQWE7SUFDZCxRQUFDLGVBQWE7SUFDZCxRQUFDLGdCQUFhO0lBQ2QsUUFBQyxnQkFBYTtJQUNkLFFBQUMsYUFBYTtJQUNkLFFBQUMsZUFBYTthQUVkLFFBQUk7O1FBQUQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFQyxLQUFDOzs7c0JBRUw7Ozs7UUFFSSxPQUFPLEtBQUMsRUFBRTtRQUNWLE9BQU8sS0FBQyxFQUFFO1lBRVAsS0FBQyxLQUFNLFNBQVEsS0FBQyxRQUFTLFNBQVEsS0FBQzs7Z0NBQ3JCLEtBQUM7OztnQkFBVDtxQ0FDWTs7O29CQUFSO29CQUNBLEtBQUssT0FBUTtvQkFDYixLQUFLLEtBQVE7b0JBQ2IsS0FBSyxLQUFRO29CQUNiLEtBQUssT0FBUTtvQkFDYixLQUFLLEtBQVE7b0JBQ2IsS0FBSyxRQUFRO29CQUNiLEtBQUssT0FBUTs7Ozs7O1lBRXJCLEtBQUMsT0FBTztZQUNSLEtBQUMsT0FBTztZQUNSLEtBQUMsSUFBSSxLQUFLLE9BQU8sS0FBSzs7d0JBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxHQUFHLEtBQUssS0FBSyxLQUFLLEdBQUcsS0FBSyxNQUFNLEtBQUssS0FBSzs7O1FBRTlGLEtBQUM7UUFDRCxLQUFDO2VBQ0QsS0FBQzs7O3NCQUVMLGtCQUFLLEdBQUUsR0FBRSxNQUFLLElBQUc7Ozs7UUFFYixJQUFJLEtBQUssU0FBUztZQUNmLElBQUk7O2dCQUNBLEtBQUssU0FBUzs7Z0JBQ2IsT0FBTyxpQkFBaUIsT0FBTzs7WUFDbkMsS0FBQyxJQUFJLEVBQUksRUFBRSxLQUFLLEdBQUc7WUFDbkIsS0FBQyxJQUFJLElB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
