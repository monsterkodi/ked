var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var CONTROL, NONE, screen

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import color from "../../theme/color.js"

import belt from "../../edit/tool/belt.js"

import bigtext from "../../util/img/bigtext.js"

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
        this["placeCuts"] = this["placeCuts"].bind(this)
        this["ownsCells"] = this["ownsCells"].bind(this)
        this["blockRows"] = this["blockRows"].bind(this)
        this["set_block_fg"] = this["set_block_fg"].bind(this)
        this["set_block_attr"] = this["set_block_attr"].bind(this)
        this["get_block_attr"] = this["get_block_attr"].bind(this)
        this["add_cut"] = this["add_cut"].bind(this)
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
        var run, _62_19_

        this.frameRuns = ((_62_19_=this.frameRuns) != null ? _62_19_ : [])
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
        var i, j, w, _84_25_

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
            this.frameBlocks = ((_84_25_=this.frameBlocks) != null ? _84_25_ : [])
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

    screen.prototype["add_cut"] = function (x, y, char, fg, bg, scale, line, r1, r2, attr = null)
    {
        var block, c, r, w, _117_21_

        w = _k_.max(1,kseg.segWidth(char))
        if (!this.t.textSizing || r1 > r2)
        {
            return scale * w
        }
        this.clearBlocksIn(x,r1,scale * w,r2 - r1 + 1)
        block = [x,y,scale,w,line]
        block.cut = {char:char,fg:fg,attr:attr,r1:r1,r2:r2}
        for (r = _k_.max(0,r1); r <= _k_.min(this.rows - 1,r2); r++)
        {
            for (c = _k_.max(0,x); c < _k_.min(this.cols,x + scale * w); c++)
            {
                this.set(c,r,' ',fg,bg)
                this.c[r][c].block = block
            }
        }
        this.frameBlocks = ((_117_21_=this.frameBlocks) != null ? _117_21_ : [])
        this.frameBlocks.push(block)
        return scale * w
    }

    screen.prototype["get_block_attr"] = function (x, y)
    {
        var block

        block = this.blockAt(x,y)
        if (!block)
        {
            return [null,null]
        }
        if (block.cut)
        {
            return [block.cut.attr,null]
        }
        return this.get_attr(block[0],block[1])
    }

    screen.prototype["set_block_attr"] = function (x, y, attr, ul)
    {
        var block

        block = this.blockAt(x,y)
        if (!block)
        {
            return
        }
        if (block.cut)
        {
            return block.cut.attr = attr
        }
        else
        {
            return this.set_attr(block[0],block[1],attr,ul)
        }
    }

    screen.prototype["set_block_fg"] = function (x, y, fg)
    {
        var block

        block = this.blockAt(x,y)
        if (!block)
        {
            return
        }
        if (block.cut)
        {
            return block.cut.fg = fg
        }
        else
        {
            return this.set_fg(block[0],block[1],fg)
        }
    }

    screen.prototype["blockRows"] = function (block)
    {
        return (block.cut ? [block.cut.r1,block.cut.r2] : [block[1],block[1] + block[2] - 1])
    }

    screen.prototype["ownsCells"] = function (block)
    {
        var bx, by, c, r, scale, w

        ;[bx,by,scale,w] = block
        for (r = block.cut.r1; r <= block.cut.r2; r++)
        {
            for (c = bx; c < bx + scale * w; c++)
            {
                if ((this.c[r] != null ? this.c[r][c] != null ? this.c[r][c].block : undefined : undefined) !== block)
                {
                    return false
                }
            }
        }
        return true
    }

    screen.prototype["placeCuts"] = function ()
    {
        var attr, block, bx, by, ch, char, fg, img, r1, r2, scale, w, _153_34_

        var list = ((_153_34_=this.frameBlocks) != null ? _153_34_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            block = list[_a_]
            if (!block.cut)
            {
                continue
            }
            ;[bx,by,scale,w] = block
            ;({char, fg, attr, r1, r2} = block.cut)
            if (_k_.empty(char.trim()))
            {
                continue
            }
            if (!this.ownsCells(block))
            {
                continue
            }
            img = bigtext.image(this.t,char,w,fg,attr,scale)
            if (!img)
            {
                continue
            }
            ch = this.t.cellsz[1]
            this.t.placeImg(img,bx,r1,0,0,img.w,(r2 - r1 + 1) * ch,-1,(r1 - by) * ch)
        }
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
        var bx, by, c, cell, r, scale, w, _182_37_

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
        return this.frameBlocks = (((_182_37_=this.frameBlocks) != null ? _182_37_ : [])).filter(function (b)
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
        var block, bot, bx, by, scale, top, w

        var list = _k_.list(this.frameBlocks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            block = list[_a_]
            ;[bx,by,scale,w] = block
            ;[top,bot] = this.blockRows(block)
            if ((top <= y && y <= bot) && bx <= x2 && bx + scale * w - 1 >= x1)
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
        var x, y, _223_20_

        x1 = _k_.max(0,x1)
        y1 = _k_.max(0,y1)
        x2 = _k_.min(this.cols - 1,x2)
        y2 = _k_.min(this.rows - 1,y2)
        if (x1 > x2 || y1 > y2)
        {
            return
        }
        this.eraseRects = ((_223_20_=this.eraseRects) != null ? _223_20_ : [])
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
        var block, bot, bx, by, kept, scale, top, w, xx, yy, _240_34_

        kept = []
        var list = ((_240_34_=this.frameBlocks) != null ? _240_34_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            block = list[_a_]
            ;[bx,by,scale,w] = block
            ;[top,bot] = this.blockRows(block)
            if (bx <= x2 && bx + scale * w - 1 >= x1 && top <= y2 && bot >= y1)
            {
                for (yy = _k_.max(0,top); yy <= _k_.min(this.rows - 1,bot); yy++)
                {
                    for (xx = bx; xx <= _k_.min(this.cols - 1,bx + scale * w - 1); xx++)
                    {
                        this.c[yy][xx].char = ' '
                        this.c[yy][xx].block = null
                    }
                }
                if (drop || block.cut)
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
        var block, cell, _353_25_

        cell = this.c[y][x]
        if (block = cell.block)
        {
            if (x !== block[0] || y !== block[1])
            {
                return screen.BLOCK_MARK
            }
            return (((_353_25_=cell.char) != null ? _353_25_ : '')).replace(/^\x1b\]66;[^;]*;/,'').replace(/\x07$/,'')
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

        this.placeCuts()
        frame = this.renderString()
        this.lastFrame = {bytes:frame,cols:this.cols,rows:this.rows}
        return this.t.write(frame)
    }

    screen.prototype["renderString"] = function ()
    {
        var attr, bg, bgc, bx, by, char, fg, fgc, pattr, pbg, pbgc, pfg, pfgc, pul, r, s, scale, ul, width, x, x1, x2, y, y1, y2, _458_45_, _462_41_, _466_33_

        s = ''
        pbg = ''
        pfg = ''
        pbgc = undefined
        pfgc = undefined
        pattr = null
        pul = null
        var list = ((_458_45_=this.lastRuns) != null ? _458_45_ : [])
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
        var list1 = ((_462_41_=this.eraseRects) != null ? _462_41_ : [])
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
        this.lastRuns = ((_466_33_=this.frameRuns) != null ? _466_33_ : [])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NyZWVuLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3NjcmVlbi9zY3JlZW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLOztPQUNMLFlBQVo7O09BQ1ksV0FBUDs7T0FDTyxjQUFBOztBQUV0QixPQUFPLE9BQU87O0FBRWIsVUFBRDs7SUFHSSxRQUFDLGNBQWE7SUFDZCxRQUFDLGVBQWE7SUFDZCxRQUFDLGdCQUFhO0lBQ2QsUUFBQyxnQkFBYTtJQUNkLFFBQUMsYUFBYTtJQUNkLFFBQUMsZUFBYTthQUVkLFFBQUk7O1FBQUQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVDLEtBQUM7OztzQkFFTDs7OztRQUVJLE9BQU8sS0FBQyxFQUFFO1FBQ1YsT0FBTyxLQUFDLEVBQUU7WUFFUCxLQUFDLEtBQU0sU0FBUSxLQUFDLFFBQVMsU0FBUSxLQUFDOztnQ0FDckIsS0FBQzs7O2dCQUFUO3FDQUNZOzs7b0JBQVI7b0JBQ0EsS0FBSyxPQUFRO29CQUNiLEtBQUssS0FBUTtvQkFDYixLQUFLLEtBQVE7b0JBQ2IsS0FBSyxPQUFRO29CQUNiLEtBQUssS0FBUTtvQkFDYixLQUFLLFFBQVE7b0JBQ2IsS0FBSyxPQUFROzs7Ozs7WUFFckIsS0FBQyxPQUFPO1lBQ1IsS0FBQyxPQUFPO1lBQ1IsS0FBQyxJQUFJLEtBQUssT0FBTyxLQUFLOzt3QkFBUyxLQUFLLElBQUksR0FBRyxLQUFLLEdBQUcsS0FBSyxLQUFLLEtBQUssR0FBRyxLQUFLLE1BQU0sS0FBSyxLQUFLOzs7UUFFOUYsS0FBQztRQUNELEtBQUM7ZUFDRCxLQUFDOzs7c0JBRUwsa0JBQUssR0FBRSxHQUFFLE1BQUssSUFBRzs7OztRQUViLElBQUksS0FBSyxTQUFTO1lBQ2YsSUFBSTs7Z0JBQ0EsS0FBSyxTQUFTOztnQkFDYixPQUFPLGlCQUFpQixPQUFPOztZQUNuQyxLQUFDLElBQUksRUFBSSxFQUFFLEtBQUssR0FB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
