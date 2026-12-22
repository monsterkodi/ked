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
        this["set_block_fg"] = this["set_block_fg"].bind(this)
        this["set_block_attr"] = this["set_block_attr"].bind(this)
        this["get_block_attr"] = this["get_block_attr"].bind(this)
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

    cells.prototype["get_block_attr"] = function (x, y)
    {
        return this.screen.get_block_attr(this.wx(x),this.wy(y))
    }

    cells.prototype["set_block_attr"] = function (x, y, attr, ul)
    {
        if (this.inside(x,y))
        {
            return this.screen.set_block_attr(this.wx(x),this.wy(y),attr,ul)
        }
    }

    cells.prototype["set_block_fg"] = function (x, y, fg)
    {
        if (this.inside(x,y))
        {
            return this.screen.set_block_fg(this.wx(x),this.wy(y),fg)
        }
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
        var bg, fg, x, y, _177_16_, _185_20_, _186_20_, _202_26_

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
        opt.pad = ((_177_16_=opt.pad) != null ? _177_16_ : [1,0])
        fg = ((_185_20_=opt.fg) != null ? _185_20_ : '#888')
        bg = ((_186_20_=opt.bg) != null ? _186_20_ : null)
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
        var list = ((_202_26_=opt.hdiv) != null ? _202_26_ : [])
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
        var fg, sfx, zLayer, _216_24_, _217_28_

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
        fg = ((_216_24_=opt.fg) != null ? _216_24_ : '#888')
        zLayer = ((_217_28_=opt.zLayer) != null ? _217_28_ : 1000)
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
        var hpx, ids, imgId, key, oldest, t, wpx, _246_24_

        t = this.screen.t
        key = `${rect.w}x${rect.h}:${csz[0]}x${csz[1]}:${fg}`
        this.cellRectImages = ((_246_24_=this.cellRectImages) != null ? _246_24_ : new Map)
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
        var csz, ids, ph, pid, pw, t, x1, x2, y1, y2, _291_21_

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
        this.cellRectPid = ((_291_21_=this.cellRectPid) != null ? _291_21_ : 0)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2VsbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvc2NyZWVuL2NlbGxzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDc0IsV0FBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCOztPQUNZLGNBQUE7OztBQUNyQixTQUFEOzthQU1JLE9BQUk7O1FBQUQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBQVcsS0FBQyxJQUFJLEtBQUMsSUFBSSxLQUFDLE9BQU8sS0FBQyxPQUFPOzs7cUJBRXhDOztnQkFBVSxLQUFDLEVBQUUsS0FBQyxFQUFFLEtBQUMsSUFBRSxLQUFDLE9BQUssRUFBRSxLQUFDLElBQUUsS0FBQyxPQUFLOzs7cUJBQ3BDOztnQkFBUyxFQUFFLEtBQUMsS0FBSyxFQUFFLEtBQUM7OztxQkFDcEI7O2dCQUFTLEVBQUUsS0FBQyxFQUFFLEVBQUUsS0FBQyxFQUFFLEVBQUUsS0FBQyxLQUFLLEVBQUUsS0FBQzs7O3FCQUM5Qjs7Z0JBQVMsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEtBQUMsS0FBSyxFQUFFLEtBQUM7OztxQkFFNUIscUJBQVMsR0FBRyxHQUFHLE1BQU07O1FBQWI7UUFBRztRQUFHO1FBQU07OztxQkFFcEIsaUJBQUk7O2dCQUFLLElBQUksSUFBSSxLQUFDLElBQUUsS0FBQyxPQUFLLElBQUksS0FBQyxJQUFFOzs7cUJBQ2pDLGlCQUFJOztnQkFBSyxJQUFJLElBQUksS0FBQyxJQUFFLEtBQUMsT0FBSyxJQUFJLEtBQUMsSUFBRTs7O3FCQUVqQyxxQkFBUyxHQUFFOztnQkFBSyxLQUFLLEtBQUEsSUFBSSxLQUFDLFVBQVMsS0FBSyxLQUFBLElBQUksS0FBQzs7O3FCQUM3QyxzQkFBUyxHQUFFOztnQkFBUyxLQUFDLE9BQU8sRUFBRTs7O3FCQUU5QixrQkFBWSxHQUFFLEdBQUUsTUFBSyxJQUFHOztZQUFTLEtBQUMsT0FBTyxFQUFFOzttQkFBSyxLQUFDLE9BQU8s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
