var _k_ = {max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var cells

import belt from "../../edit/tool/belt.js"

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import rounded from "../../util/img/rounded.js"


cells = (function ()
{
    function cells (screen)
    {
        this.screen = screen
    
        this["adjustContrastForHighlight"] = this["adjustContrastForHighlight"].bind(this)
        this["img"] = this["img"].bind(this)
        this["set_mark"] = this["set_mark"].bind(this)
        this["draw_rounded_multi_cursor"] = this["draw_rounded_multi_cursor"].bind(this)
        this["draw_rounded_cursor"] = this["draw_rounded_cursor"].bind(this)
        this["draw_rounded_border"] = this["draw_rounded_border"].bind(this)
        this["draw_frame"] = this["draw_frame"].bind(this)
        this["fill_col"] = this["fill_col"].bind(this)
        this["fill_row"] = this["fill_row"].bind(this)
        this["fill_rect"] = this["fill_rect"].bind(this)
        this["bg_fill"] = this["bg_fill"].bind(this)
        this["bg_block"] = this["bg_block"].bind(this)
        this["bg_rect"] = this["bg_rect"].bind(this)
        this["cellForEvent"] = this["cellForEvent"].bind(this)
        this["screenForCell"] = this["screenForCell"].bind(this)
        this["cellForScreen"] = this["cellForScreen"].bind(this)
        this["rectForScreen"] = this["rectForScreen"].bind(this)
        this["isOutsideEvent"] = this["isOutsideEvent"].bind(this)
        this["isInsideEvent"] = this["isInsideEvent"].bind(this)
        this["isOutsideScreen"] = this["isOutsideScreen"].bind(this)
        this["isInsideScreen"] = this["isInsideScreen"].bind(this)
        this["isOutsideCell"] = this["isOutsideCell"].bind(this)
        this["isInsideCell"] = this["isInsideCell"].bind(this)
        this["row"] = this["row"].bind(this)
        this["get_mark"] = this["get_mark"].bind(this)
        this["get_fg"] = this["get_fg"].bind(this)
        this["get_bg"] = this["get_bg"].bind(this)
        this["get_char"] = this["get_char"].bind(this)
        this["blockAt"] = this["blockAt"].bind(this)
        this["hasBlockIn"] = this["hasBlockIn"].bind(this)
        this["isScaled"] = this["isScaled"].bind(this)
        this["get_attr"] = this["get_attr"].bind(this)
        this["set_attr"] = this["set_attr"].bind(this)
        this["set_fg_bg"] = this["set_fg_bg"].bind(this)
        this["set_fg"] = this["set_fg"].bind(this)
        this["set_bg"] = this["set_bg"].bind(this)
        this["set_ch_fg"] = this["set_ch_fg"].bind(this)
        this["set_char"] = this["set_char"].bind(this)
        this["set_unsafe"] = this["set_unsafe"].bind(this)
        this["set"] = this["set"].bind(this)
        this["erase_blocks"] = this["erase_blocks"].bind(this)
        this["erase_scaled"] = this["erase_scaled"].bind(this)
        this["add_scaled"] = this["add_scaled"].bind(this)
        this["add"] = this["add"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this.x = this.y = this.cols = this.rows = 0
    }

    cells.prototype["rect"] = function ()
    {
        return [this.x,this.y,this.x + this.cols - 1,this.y + this.rows - 1]
    }

    cells.prototype["size"] = function ()
    {
        return {x:this.cols,y:this.rows}
    }

    cells.prototype["xywh"] = function ()
    {
        return {x:this.x,y:this.y,w:this.cols,h:this.rows}
    }

    cells.prototype["zwh"] = function ()
    {
        return {x:0,y:0,w:this.cols,h:this.rows}
    }

    cells.prototype["layout"] = function (x, y, cols, rows)
    {
        this.x = x
        this.y = y
        this.cols = cols
        this.rows = rows
    }

    cells.prototype["wx"] = function (x)
    {
        return (x < 0 ? this.x + this.cols + x : this.x + x)
    }

    cells.prototype["wy"] = function (y)
    {
        return (y < 0 ? this.y + this.rows + y : this.y + y)
    }

    cells.prototype["inside"] = function (x, y)
    {
        return (0 <= x && x < this.cols) && (0 <= y && y < this.rows)
    }

    cells.prototype["outside"] = function (x, y)
    {
        return !this.inside(x,y)
    }

    cells.prototype["add"] = function (x, y, char, fg, bg)
    {
        if (this.inside(x,y))
        {
            return this.screen.add(this.wx(x),this.wy(y),char,fg,bg)
        }
        else
        {
            return Infinity
        }
    }

    cells.prototype["add_scaled"] = function (x, y, char, fg, bg, scale, line = null, attr = null)
    {
        var w

        if (this.inside(x,y) && (scale <= 1 || y + scale <= this.rows))
        {
            w = this.screen.add_scaled(this.wx(x),this.wy(y),char,fg,bg,scale,line)
            if (attr)
            {
                this.screen.set_attr(this.wx(x),this.wy(y),attr,null)
            }
            return w
        }
        if (scale > 1 && (0 <= x && x < this.cols) && y < this.rows && y + scale > 0)
        {
            return this.screen.add_cut(this.wx(x),this.y + y,char,fg,bg,scale,line,this.wy(_k_.max(0,y)),this.wy(_k_.min(this.rows,y + scale) - 1),attr)
        }
        return Infinity
    }

    cells.prototype["erase_scaled"] = function (x1, y1, x2, y2, bg = null)
    {
        return this.screen.erase_scaled(this.wx(x1),this.wy(y1),this.wx(x2),this.wy(y2),bg)
    }

    cells.prototype["erase_blocks"] = function (x1, y1, x2, y2)
    {
        return this.screen.erase_blocks(this.wx(x1),this.wy(y1),this.wx(x2),this.wy(y2))
    }

    cells.prototype["set"] = function (x, y, char, fg, bg)
    {
        if (this.inside(x,y))
        {
            return this.screen.set(this.wx(x),this.wy(y),char,fg,bg)
        }
    }

    cells.prototype["set_unsafe"] = function (x, y, char, fg, bg)
    {
        return this.screen.set(this.x + x,this.y + y,char,fg,bg)
    }

    cells.prototype["set_char"] = function (x, y, char)
    {
        if (this.inside(x,y))
        {
            return this.screen.set_char(this.wx(x),this.wy(y),char)
        }
    }

    cells.prototype["set_ch_fg"] = function (x, y, char, fg)
    {
        if (this.inside(x,y))
        {
            return this.screen.set_ch_fg(this.wx(x),this.wy(y),char,fg)
        }
    }

    cells.prototype["set_bg"] = function (x, y, bg)
    {
        if (this.inside(x,y))
        {
            return this.screen.set_bg(this.wx(x),this.wy(y),bg)
        }
    }

    cells.prototype["set_fg"] = function (x, y, fg)
    {
        if (this.inside(x,y))
        {
            return this.screen.set_fg(this.wx(x),this.wy(y),fg)
        }
    }

    cells.prototype["set_fg_bg"] = function (x, y, fg, bg)
    {
        if (this.inside(x,y))
        {
            return this.screen.set_fg_bg(this.wx(x),this.wy(y),fg,bg)
        }
    }

    cells.prototype["set_attr"] = function (x, y, attr, ul)
    {
        if (this.inside(x,y))
        {
            return this.screen.set_attr(this.wx(x),this.wy(y),attr,ul)
        }
    }

    cells.prototype["get_attr"] = function (x, y)
    {
        return this.screen.get_attr(this.wx(x),this.wy(y))
    }

    cells.prototype["isScaled"] = function (x, y)
    {
        return this.screen.isBlock(this.wx(x),this.wy(y))
    }

    cells.prototype["hasBlockIn"] = function (x1, x2, y)
    {
        return this.screen.hasBlockIn(this.wx(x1),this.wx(x2),this.wy(y))
    }

    cells.prototype["blockAt"] = function (x, y)
    {
        var block

        block = this.screen.blockAt(this.wx(x),this.wy(y))
        if (!(block != null))
        {
            return
        }
        return [block[0] - this.x,block[1] - this.y,block[2],block[3],block[4]]
    }

    cells.prototype["get_char"] = function (x, y)
    {
        return this.screen.get_char(this.wx(x),this.wy(y))
    }

    cells.prototype["get_bg"] = function (x, y)
    {
        return this.screen.get_bg(this.wx(x),this.wy(y))
    }

    cells.prototype["get_fg"] = function (x, y)
    {
        return this.screen.get_fg(this.wx(x),this.wy(y))
    }

    cells.prototype["get_mark"] = function (x, y)
    {
        return (this.inside(x,y) ? this.screen.get_mark(this.wx(x),this.wy(y)) : undefined)
    }

    cells.prototype["row"] = function (y)
    {
        var x

        return (function () { var r_a_ = []; for (x = 0; x < this.cols; x++)  { r_a_.push(this.screen.dumpChar(this.wx(x),this.wy(y)))  } return r_a_ }).bind(this)().join('').replace(/\s+$/,'')
    }

    cells.prototype["isInsideCell"] = function (x, y)
    {
        ;[x,y] = belt.pos(x,y)
        return ((0 <= x && x < this.cols)) && ((0 <= y && y < this.rows))
    }

    cells.prototype["isOutsideCell"] = function (x, y)
    {
        ;[x,y] = belt.pos(x,y)
        return x < 0 || x >= this.cols || y < 0 || y >= this.rows
    }

    cells.prototype["isInsideScreen"] = function (x, y)
    {
        return this.isInsideCell(this.cellForScreen(x,y))
    }

    cells.prototype["isOutsideScreen"] = function (x, y)
    {
        return this.isOutsideCell(this.cellForScreen(x,y))
    }

    cells.prototype["isInsideEvent"] = function (evt)
    {
        return this.isInsideCell(this.cellForEvent(evt))
    }

    cells.prototype["isOutsideEvent"] = function (evt)
    {
        return this.isOutsideCell(this.cellForEvent(evt))
    }

    cells.prototype["rectForScreen"] = function (rct)
    {
        var p1, p2

        p1 = this.cellForScreen(rct[0],rct[1])
        p2 = this.cellForScreen(rct[2],rct[3])
        return [p1[0],p1[1],p2[0],p2[1]]
    }

    cells.prototype["cellForScreen"] = function (x, y)
    {
        ;[x,y] = belt.pos(x,y)
        return [x - this.x,y - this.y]
    }

    cells.prototype["screenForCell"] = function (x, y)
    {
        ;[x,y] = belt.pos(x,y)
        return [x + this.x,y + this.y]
    }

    cells.prototype["cellForEvent"] = function (evt)
    {
        return this.cellForScreen(evt.cell)
    }

    cells.prototype["bg_rect"] = function (x1, y1, x2, y2, bg)
    {
        var col, row

        if (x1 < 0)
        {
            x1 = this.cols + x1
        }
        if (x2 < 0)
        {
            x2 = this.cols + x2
        }
        if (y1 < 0)
        {
            y1 = this.rows + y1
        }
        if (y2 < 0)
        {
            y2 = this.rows + y2
        }
        for (row = y1; row <= y2; row++)
        {
            if (row < this.rows)
            {
                for (col = x1; col <= x2; col++)
                {
                    if (col < this.cols)
                    {
                        this.set_bg(col,row,bg)
                    }
                }
            }
        }
    }

    cells.prototype["bg_block"] = function (block, bg)
    {
        var c, r

        for (r = block[1]; r < _k_.min(this.rows,block[1] + block[2]); r++)
        {
            for (c = block[0]; c < _k_.min(this.cols,block[0] + block[2] * block[3]); c++)
            {
                this.set_bg(c,r,bg)
            }
        }
    }

    cells.prototype["bg_fill"] = function (x1, y1, x2, y2, bg)
    {
        var col, row

        if (x1 < 0)
        {
            x1 = this.cols + x1
        }
        if (x2 < 0)
        {
            x2 = this.cols + x2
        }
        if (y1 < 0)
        {
            y1 = this.rows + y1
        }
        if (y2 < 0)
        {
            y2 = this.rows + y2
        }
        if (x1 > x2)
        {
            return
        }
        for (row = y1; row <= y2; row++)
        {
            if (row < this.rows)
            {
                for (col = x1; col <= x2; col++)
                {
                    if (col < this.cols)
                    {
                        this.set_bg(col,row,bg)
                        this.set_char(col,row,' ')
                    }
                }
            }
        }
    }

    cells.prototype["fill_rect"] = function (x1, y1, x2, y2, char, fg, bg)
    {
        var col, row

        x1 = _k_.clamp(0,this.cols - 1,x1)
        y1 = _k_.clamp(0,this.rows - 1,y1)
        if (x2 < 0)
        {
            x2 = this.cols + x2
        }
        if (y2 < 0)
        {
            y2 = this.rows + y2
        }
        for (row = y1; row <= y2; row++)
        {
            for (col = x1; col <= x2; col++)
            {
                this.set(col,row,char,fg,bg)
            }
        }
    }

    cells.prototype["fill_row"] = function (row, x1, x2, char, fg, bg)
    {
        var col

        if (x1 < 0 && x2 < 0)
        {
            return
        }
        x1 = _k_.clamp(0,this.cols - 1,x1)
        x2 = _k_.clamp(0,this.cols - 1,x2)
        if (x2 < x1)
        {
            return
        }
        for (col = x1; col <= x2; col++)
        {
            this.set(col,row,((char.length > 1 ? char[col % char.length] : char)),fg,bg)
        }
    }

    cells.prototype["fill_col"] = function (col, y1, y2, char, fg, bg)
    {
        var row

        if (y1 < 0 && y2 < 0)
        {
            return
        }
        y1 = _k_.clamp(0,this.rows - 1,y1)
        y2 = _k_.clamp(0,this.rows - 1,y2)
        if (y2 < y1)
        {
            return
        }
        for (row = y1; row <= y2; row++)
        {
            this.set(col,row,char,fg,bg)
        }
    }

    cells.prototype["draw_frame"] = function (x1, y1, x2, y2, opt)
    {
        var bg, fg, x, y, _173_16_, _181_20_, _182_20_, _198_26_

        if (x1 < 0 && x2 < 0)
        {
            return
        }
        if (y1 < 0 && y2 < 0)
        {
            return
        }
        if (x2 < 0)
        {
            x2 = this.cols + x2
        }
        if (y2 < 0)
        {
            y2 = this.rows + y2
        }
        opt = (opt != null ? opt : {})
        opt.pad = ((_173_16_=opt.pad) != null ? _173_16_ : [1,0])
        fg = ((_181_20_=opt.fg) != null ? _181_20_ : '#888')
        bg = ((_182_20_=opt.bg) != null ? _182_20_ : null)
        this.set(x1,y1,'╭',fg,bg)
        this.set(x2,y1,'╮',fg,bg)
        this.set(x1,y2,'╰',fg,bg)
        this.set(x2,y2,'╯',fg,bg)
        this.fill_row(y1,x1 + 1,x2 - 1,'─',fg,bg)
        this.fill_row(y2,x1 + 1,x2 - 1,'─',fg,bg)
        this.fill_col(x1,y1 + 1,y2 - 1,'│',fg,bg)
        this.fill_col(x2,y1 + 1,y2 - 1,'│',fg,bg)
        for (x = 0; x < opt.pad[0]; x++)
        {
            this.fill_col(x1 + 1 + x,y1 + 1,y2 - 1,' ',fg,bg)
            this.fill_col(x2 - 1 - x,y1 + 1,y2 - 1,' ',fg,bg)
        }
        var list = ((_198_26_=opt.hdiv) != null ? _198_26_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            y = list[_a_]
            this.set(x1,y,'',fg,bg)
            this.set(x2,y,'',fg,bg)
            this.fill_row(y,x1 + 1,x2 - 1,'─',fg,bg)
        }
    }

    cells.prototype["draw_rounded_border"] = function (x1, y1, x2, y2, opt)
    {
        var fg, sfx, zLayer, _212_24_, _213_28_

        if (x1 < 0 && x2 < 0)
        {
            return
        }
        if (y1 < 0 && y2 < 0)
        {
            return
        }
        if (x2 < 0)
        {
            x2 = this.cols + x2
        }
        if (y2 < 0)
        {
            y2 = this.rows + y2
        }
        opt = (opt != null ? opt : {})
        fg = ((_212_24_=opt.fg) != null ? _212_24_ : '#888')
        zLayer = ((_213_28_=opt.zLayer) != null ? _213_28_ : 1000)
        sfx = (opt.flat ? rounded.FLAT : '')
        this.img(x1,y1,'rounded.border.tl',fg,zLayer)
        this.img(x2,y1,'rounded.border.tr',fg,zLayer)
        this.img(x1,y2,'rounded.border.bl',fg,zLayer)
        this.img(x2,y2,'rounded.border.br' + sfx,fg,zLayer)
        this.img(x1 + 1,y1,'rounded.border.t',fg,zLayer,x2 - 1)
        if (y1 + 1 < y2)
        {
            this.img(x1,y1 + 1,'rounded.border.l',fg,zLayer,x1,y2 - 1)
        }
        if (x1 + 1 < x2)
        {
            this.img(x1 + 1,y2,'rounded.border.lb' + sfx,fg,zLayer)
        }
        this.img(x1 + 2,y2,'rounded.border.b' + sfx,fg,zLayer,x2 - 1)
        if (y1 + 1 < y2)
        {
            this.img(x2,y1 + 1,'rounded.border.rt' + sfx,fg,zLayer,x2)
        }
        if (y1 + 2 < y2)
        {
            return this.img(x2,y1 + 2,'rounded.border.r' + sfx,fg,zLayer,x2,y2 - 1)
        }
    }

    cells.prototype["draw_vertical_padding"] = function (x, y, fg, bg, zLayer = 1000)
    {
        return rounded.place(this.wx(x),this.wy(y),'rounded.vertical',fg,null,null,zLayer,bg)
    }

    cells.prototype["draw_horizontal_padding"] = function (x, y, fg, bg, zLayer = 1000)
    {
        return rounded.place(this.wx(x),this.wy(y),'rounded.horizontal',fg,null,null,zLayer,bg)
    }

    cells.prototype["cellRectImageIdsFor"] = function (rect, csz, fg)
    {
        var hpx, ids, imgId, key, oldest, t, wpx, _242_24_

        t = this.screen.t
        key = `${rect.w}x${rect.h}:${csz[0]}x${csz[1]}:${fg}`
        this.cellRectImages = ((_242_24_=this.cellRectImages) != null ? _242_24_ : new Map)
        if (ids = this.cellRectImages.get(key))
        {
            this.cellRectImages.delete(key)
            this.cellRectImages.set(key,ids)
            return ids
        }
        wpx = rect.w * csz[0]
        hpx = rect.h * csz[1]
        ids = [t.sendImg(rounded.cellRect('top',wpx,csz[1],fg)),t.sendImg(rounded.cellRect('bottom',wpx,csz[1],fg)),t.sendImg(rounded.cellRect('left',csz[0],hpx,fg)),t.sendImg(rounded.cellRect('right',csz[0],hpx,fg))]
        this.cellRectImages.set(key,ids)
        while (this.cellRectImages.size > 32)
        {
            oldest = this.cellRectImages.keys().next().value
            var list = _k_.list(this.cellRectImages.get(oldest))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                imgId = list[_a_]
                t.deleteImage(imgId)
            }
            this.cellRectImages.delete(oldest)
        }
        return ids
    }

    cells.prototype["draw_cell_rect"] = function (rect, fg)
    {
        this.cellRect = rect
        return this.place_cell_rect(rect,fg)
    }

    cells.prototype["place_cell_rect"] = function (rect, fg)
    {
        var csz, ids, ph, pid, pw, t, x1, x2, y1, y2, _287_21_

        t = this.screen.t
        csz = t.cellsz
        if (_k_.empty(csz))
        {
            return []
        }
        ids = this.cellRectImageIdsFor(rect,csz,((fg != null ? fg : theme.editor.cellrect)))
        x1 = this.wx(rect.x)
        y1 = this.wy(rect.y)
        x2 = this.wx(rect.x + rect.w - 1)
        y2 = this.wy(rect.y + rect.h - 1)
        this.cellRectPid = ((_287_21_=this.cellRectPid) != null ? _287_21_ : 0)
        this.cellRectPid += 1
        pid = this.cellRectPid
        pw = rect.w * csz[0]
        ph = rect.h * csz[1]
        t.placeOverlay(ids[0],pid,x1,y1,0,pw,csz[1])
        t.placeOverlay(ids[1],pid,x1,y2,0,pw,csz[1])
        t.placeOverlay(ids[2],pid,x1,y1,0,csz[0],ph)
        t.placeOverlay(ids[3],pid,x2,y1,0,csz[0],ph)
        return [[ids[0],pid],[ids[1],pid],[ids[2],pid],[ids[3],pid]]
    }

    cells.prototype["del_cell_rect"] = function (rectid)
    {
        delete this.cellRect
        return this.hide_cell_rect(rectid)
    }

    cells.prototype["hide_cell_rect"] = function (rectid)
    {
        var imgId, pid

        if (_k_.empty(rectid))
        {
            return
        }
        var list = _k_.list(rectid)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            imgId = list[_a_][0]
            pid = list[_a_][1]
            this.screen.t.hideOverlay(imgId,pid)
        }
    }

    cells.prototype["draw_rounded_cursor"] = function (x, y, fg, scale = 1)
    {
        this.set_mark(x,y,'main')
        return rounded.place(this.wx(x),this.wy(y),"rounded.cursor",fg,null,null,1000,null,scale)
    }

    cells.prototype["draw_rounded_multi_cursor"] = function (x, y, fg, scale = 1)
    {
        this.set_mark(x,y,'multi')
        return rounded.place(this.wx(x),this.wy(y),"rounded.multi",fg,null,null,1000,null,scale)
    }

    cells.prototype["set_mark"] = function (x, y, kind)
    {
        if (this.inside(x,y))
        {
            return this.screen.set_mark(this.wx(x),this.wy(y),kind)
        }
    }

    cells.prototype["img"] = function (x, y, name, fg, zLayer = 1000, xe, ye)
    {
        if (this.outside(x,y))
        {
            return
        }
        return rounded.place(this.wx(x),this.wy(y),name,fg,this.wx(xe),this.wy(ye),zLayer)
    }

    cells.prototype["adjustContrastForHighlight"] = function (x, y, highlightColor)
    {
        var ofg

        ofg = this.get_fg(x,y)
        return this.set_fg(x,y,color.adjustForBackground(ofg,highlightColor))
    }

    return cells
})()

export default cells;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2VsbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvc2NyZWVuL2NlbGxzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDc0IsV0FBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCOztPQUNZLGNBQUE7OztBQUNyQixTQUFEOzthQU1JLE9BQUk7O1FBQUQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBQVcsS0FBQyxJQUFJLEtBQUMsSUFBSSxLQUFDLE9BQU8sS0FBQyxPQUFPOzs7cUJBRXhDOztnQkFBVSxLQUFDLEVBQUUsS0FBQyxFQUFFLEtBQUMsSUFBRSxLQUFDLE9BQUssRUFBRSxLQUFDLElBQUUsS0FBQyxPQUFLOzs7cUJBQ3BDOztnQkFBUyxFQUFFLEtBQUMsS0FBSyxFQUFFLEtBQUM7OztxQkFDcEI7O2dCQUFTLEVBQUUsS0FBQyxFQUFFLEVBQUUsS0FBQyxFQUFFLEVBQUUsS0FBQyxLQUFLLEVBQUUsS0FBQzs7O3FCQUM5Qjs7Z0JBQVMsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEtBQUMsS0FBSyxFQUFFLEtBQUM7OztxQkFFNUIscUJBQVMsR0FBRyxHQUFHLE1BQU07O1FBQWI7UUFBRztRQUFHO1FBQU07OztxQkFFcEIsaUJBQUk7O2dCQUFLLElBQUksSUFBSSxLQUFDLElBQUUsS0FBQyxPQUFLLElBQUksS0FBQyxJQUFFOzs7cUJBQ2pDLGlCQUFJOztnQkFBSyxJQUFJLElBQUksS0FBQyxJQUFFLEtBQUMsT0FBSyxJQUFJLEtBQUMsSUFBRTs7O3FCQUVqQyxxQkFBUyxHQUFFOztnQkFBSyxLQUFLLEtBQUEsSUFBSSxLQUFDLFVBQVMsS0FBSyxLQUFBLElBQUksS0FBQzs7O3FCQUM3QyxzQkFBUyxHQUFFOztnQkFBUyxLQUFDLE9BQU8sRUFBRTs7O3FCQUU5QixrQkFBWSxHQUFFLEdBQUUsTUFBSyxJQUFHOztZQUFTLEtBQUMsT0FBTyxFQUFFOzttQkFBSyxLQUFDLE9BQU8sSUFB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
