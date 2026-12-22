var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var CONTROL, NONE, screen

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
        this["get_mark"] = this["get_mark"].bind(this)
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

    screen.prototype["get_mark"] = function (x, y)
    {
        return (this.c[y] != null ? this.c[y][x] != null ? this.c[y][x].mark : undefined : undefined)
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
        var attr, bg, bgc, bx, by, char, fg, fgc, pattr, pbg, pbgc, pfg, pfgc, pul, r, s, scale, ul, width, x, x1, x2, y, y1, y2, _391_45_, _395_41_, _399_33_

        s = ''
        pbg = ''
        pfg = ''
        pbgc = undefined
        pfgc = undefined
        pattr = null
        pul = null
        var list = ((_391_45_=this.lastRuns) != null ? _391_45_ : [])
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
        var list1 = ((_395_41_=this.eraseRects) != null ? _395_41_ : [])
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
        this.lastRuns = ((_399_33_=this.frameRuns) != null ? _399_33_ : [])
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
                s += (CONTROL.test(char) ? ' ' : char)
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

CONTROL = /^[\x00-\x1f\x7f]$/

function sameColor (a, b)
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

function attrCodes (attr, ul)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyZWVuLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3NjcmVlbi9zY3JlZW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLOztPQUNMLFlBQVo7O09BQ1ksV0FBUDs7QUFFZixPQUFPLE9BQU87O0FBRWIsVUFBRDs7SUFHSSxRQUFDLGNBQWE7SUFDZCxRQUFDLGVBQWE7SUFDZCxRQUFDLGdCQUFhO0lBQ2QsUUFBQyxnQkFBYTtJQUNkLFFBQUMsYUFBYTtJQUNkLFFBQUMsZUFBYTthQUVkLFFBQUk7O1FBQUQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsS0FBQzs7O3NCQUVMOzs7O1FBRUksT0FBTyxLQUFDLEVBQUU7UUFDVixPQUFPLEtBQUMsRUFBRTtZQUVQLEtBQUMsS0FBTSxTQUFRLEtBQUMsUUFBUyxTQUFRLEtBQUM7O2dDQUNyQixLQUFDOzs7Z0JBQVQ7cUNBQ1k7OztvQkFBUjtvQkFDQSxLQUFLLE9BQVE7b0JBQ2IsS0FBSyxLQUFRO29CQUNiLEtBQUssS0FBUTtvQkFDYixLQUFLLE9BQVE7b0JBQ2IsS0FBSyxLQUFRO29CQUNiLEtBQUssUUFBUTtvQkFDYixLQUFLLE9BQVE7Ozs7OztZQUVyQixLQUFDLE9BQU87WUFDUixLQUFDLE9BQU87WUFDUixLQUFDLElBQUksS0FBSyxPQUFPLEtBQUs7O3dCQUFTLEtBQUssSUFBSSxHQUFHLEtBQUssR0FBRyxLQUFLLEtBQUssS0FBSyxHQUFHLEtBQUssTUFBTSxLQUFLLEtBQUs7OztRQUU5RixLQUFDO1FBQ0QsS0FBQztlQUNELEtBQUM7OztzQkFFTCxrQkFBSyxHQUFFLEdBQUUsTUFBSyxJQUFHOzs7O1FBRWIsSUFBSSxLQUFLLFNBQVM7WUFDZixJQUFJOztnQkFDQSxLQUFLLFNBQVM7O2dCQUNiLE9BQU8saUJBQWlCLE9BQU87O1lBQ25DLEtBQUMsSUFBSSxFQUFJLEVBQUUsS0FBSyxHQUFHO1lBQ25CLEtBQUMsSUFBSSxJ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
