var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var crumps

import kxk from "../../../kxk.js"
let slash = kxk.slash
let kseg = kxk.kseg

import theme from "../../theme/theme.js"

import diritem from "../../util/diritem.js"

import view from "./view.js"
import crumbs from "./crumbs.js"
import bubble from "./bubble.js"


crumps = (function ()
{
    _k_.extend(crumps, view)
    crumps["SYMBOLS"] = {modified:'◆',added:'✔',deleted:'✘',renamed:'➜'}
    crumps["SYMBOL_COLORS"] = {modified:[50,50,50],added:[0,200,0],deleted:[155,0,0],renamed:[150,150,250]}
    function crumps (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["onBubbleAction"] = this["onBubbleAction"].bind(this)
        this["onCrumbsAction"] = this["onCrumbsAction"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["applySelected"] = this["applySelected"].bind(this)
        this["setSelected"] = this["setSelected"].bind(this)
        this["applyCursor"] = this["applyCursor"].bind(this)
        this["setCursorCol"] = this["setCursorCol"].bind(this)
        this["partAtCol"] = this["partAtCol"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["bubbleItem"] = this["bubbleItem"].bind(this)
        this["used"] = this["used"].bind(this)
        this["min"] = this["min"].bind(this)
        this["want"] = this["want"].bind(this)
        this["measure"] = this["measure"].bind(this)
        this["clip"] = this["clip"].bind(this)
        this["setLimit"] = this["setLimit"].bind(this)
        this["extraWidth"] = this["extraWidth"].bind(this)
        this["textWidth"] = this["textWidth"].bind(this)
        this["fileText"] = this["fileText"].bind(this)
        this["fileRow"] = this["fileRow"].bind(this)
        this["dirsWidth"] = this["dirsWidth"].bind(this)
        this["iconWidth"] = this["iconWidth"].bind(this)
        this["filePath"] = this["filePath"].bind(this)
        this["dirPath"] = this["dirPath"].bind(this)
        this["resolve"] = this["resolve"].bind(this)
        this["set"] = this["set"].bind(this)
        this["setIcon"] = this["setIcon"].bind(this)
        this["setColor"] = this["setColor"].bind(this)
        this["setSymbol"] = this["setSymbol"].bind(this)
        crumps.__super__.constructor.call(this,this.screen,this.name)
        this.crumbs = new crumbs(this.screen,`${this.name}_crumbs`)
        this.bubble = new bubble(this.screen,`${this.name}_bubble`)
        this.crumbs.setColor('fg',theme.crumps.dir.fg)
        this.crumbs.setColor('bg',theme.crumps.dir.bg)
        this.crumbs.setColor('hover',theme.crumps.dir.hover)
        this.bubble.setColor('bg',theme.crumps.file.bg)
        this.bubble.setColor('hover',theme.crumps.file.hover)
        this.crumbs.dotlessRelative = true
        this.crumbs.on('action',this.onCrumbsAction)
        this.bubble.on('action',this.onBubbleAction)
        this.mouseItems = [this.crumbs,this.bubble]
        this.icons = {}
        this.value = ''
        this.dirs = []
        this.dropped = 0
        this.lay = {cw:0,bw:0,text:''}
        this.cursorCol = null
        this.lit = false
    }

    crumps["partsOfPath"] = function (path)
    {
        return slash.split(slash.dir(path)).concat([slash.file(path)])
    }

    crumps["textForPath"] = function (path)
    {
        return crumps.partsOfPath(path).map(function (p)
        {
            return ` ${p} `
        }).join('')
    }

    crumps["bubbleCol"] = function (path)
    {
        return kseg.width(crumps.textForPath(path)) - kseg.width(slash.file(path)) - 1
    }

    crumps["symbolChar"] = function (name)
    {
        return crumps.SYMBOLS[name]
    }

    crumps["symbolColor"] = function (char)
    {
        var c, name

        for (name in crumps.SYMBOLS)
        {
            c = crumps.SYMBOLS[name]
            if (c === char)
            {
                return crumps.SYMBOL_COLORS[name]
            }
        }
        return undefined
    }

    crumps.prototype["setSymbol"] = function (name)
    {
        var char

        char = crumps.symbolChar(name)
        return this.setIcon('front',char,((char ? crumps.SYMBOL_COLORS[name] : null)))
    }

    crumps.prototype["setColor"] = function (key, clr)
    {
        if (key === 'empty')
        {
            this.crumbs.setColor('empty',clr)
            this.bubble.setColor('empty',clr)
        }
        return crumps.__super__.setColor.call(this,key,clr)
    }

    crumps.prototype["setIcon"] = function (place, text, fg)
    {
        if ((this.icons[place] != null ? this.icons[place].text : undefined) === ((!_k_.empty((text)) ? text : undefined)) && (this.icons[place] != null ? this.icons[place].fg : undefined) === fg)
        {
            return
        }
        if (!_k_.empty(text))
        {
            this.icons[place] = {text:text,fg:fg}
        }
        else
        {
            delete this.icons[place]
        }
        return this.itemKey = null
    }

    crumps.prototype["set"] = function (path, opt)
    {
        var dir, _102_26_, _103_27_, _107_23_

        this.value = _k_.trim((path != null ? path : ''))
        this.label = (opt != null ? opt.label : undefined)
        this.ext = ((_102_26_=(opt != null ? opt.ext : undefined)) != null ? _102_26_ : '')
        this.abs = (((_103_27_=(opt != null ? opt.dir : undefined)) != null ? _103_27_ : this.value))[0] === '/'
        this.itemKey = null
        this.stale = true
        dir = ((_107_23_=(opt != null ? opt.dir : undefined)) != null ? _107_23_ : ((this.dirOnly ? this.value : slash.dir(this.value))))
        this.dirs = (this.omitDir ? [] : slash.split(dir))
        return this.file = (this.dirOnly ? '' : slash.file(this.value))
    }

    crumps.prototype["resolve"] = function (rel)
    {
        if (!_k_.empty(this.base))
        {
            return slash.path(this.base,rel)
        }
        return (this.abs ? '/' + rel : rel)
    }

    crumps.prototype["dirPath"] = function (index)
    {
        return this.resolve(this.dirs.slice(0, typeof index === 'number' ? index+1 : Infinity).join('/'))
    }

    crumps.prototype["filePath"] = function ()
    {
        return (!_k_.empty((this.base)) ? slash.path(this.base,this.value) : this.value)
    }

    crumps.prototype["iconWidth"] = function ()
    {
        return (this.icons.front ? kseg.width(this.icons.front.text) + 1 : 0)
    }

    crumps.prototype["dirsWidth"] = function (from = 0)
    {
        var d, w

        w = 0
        var list = _k_.list(this.dirs.slice(from))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            d = list[_a_]
            w += 2 + kseg.width(d)
        }
        return w
    }

    crumps.prototype["fileRow"] = function ()
    {
        var name, _132_22_

        if (this.dirOnly || (_k_.empty((this.label)) && _k_.empty((this.file))))
        {
            return null
        }
        name = ((_132_22_=this.label) != null ? _132_22_ : this.file)
        if (this.fileStyle === 'row')
        {
            return diritem.row({path:((!_k_.empty((this.ext)) ? `${name}.${this.ext}` : name)),type:'file',false:false})
        }
        return {text:name}
    }

    crumps.prototype["fileText"] = function ()
    {
        var _137_27_, _137_34_

        return ((_137_34_=((_137_27_=this.fileRow()) != null ? _137_27_.text : undefined)) != null ? _137_34_ : '')
    }

    crumps.prototype["textWidth"] = function ()
    {
        return kseg.width(this.fileText())
    }

    crumps.prototype["extraWidth"] = function ()
    {
        return 2 + ((this.icons.file ? 1 + kseg.width(this.icons.file.text) : 0))
    }

    crumps.prototype["setLimit"] = function (limit)
    {
        if (this.limit === limit)
        {
            return
        }
        this.limit = limit
        return this.itemKey = null
    }

    crumps.prototype["clip"] = function (text, cols)
    {
        if (kseg.width(text) <= cols)
        {
            return text
        }
        return kseg.str(kseg(text).slice(0,_k_.max(1,cols) - 1)) + '…'
    }

    crumps.prototype["measure"] = function (avail)
    {
        var bw, cw, dropped, extra, room, row, text

        row = this.fileRow()
        extra = (this.icons.file ? 1 + kseg.width(this.icons.file.text) : 0)
        text = ''
        bw = 0
        if (row)
        {
            text = row.text
            if (this.limit)
            {
                text = this.clip(text,this.limit)
            }
            bw = 2 + extra + kseg.width(text)
            if (bw > avail)
            {
                text = this.clip(text,_k_.max(1,avail - 2 - extra))
                bw = 2 + extra + kseg.width(text)
            }
        }
        room = avail - bw
        dropped = 0
        cw = 0
        if (this.dirs.length)
        {
            while (dropped < this.dirs.length - 1 && this.dirsWidth(dropped) > room)
            {
                dropped++
            }
            cw = this.dirsWidth(dropped)
            if (cw > room)
            {
                dropped = this.dirs.length
                cw = 0
            }
            else if (this.padLast && bw === 0)
            {
                cw = room
            }
        }
        return {row:row,text:text,bw:bw,cw:cw,dropped:dropped}
    }

    crumps.prototype["want"] = function ()
    {
        var m

        m = this.measure(Infinity)
        return this.iconWidth() + m.cw + m.bw
    }

    crumps.prototype["min"] = function ()
    {
        var last, m

        m = this.measure(Infinity)
        last = (this.dirs.length ? 2 + kseg.width(this.dirs.slice(-1)[0]) : 0)
        return this.iconWidth() + last + m.bw
    }

    crumps.prototype["used"] = function ()
    {
        return this.iconWidth() + this.lay.cw + this.lay.bw
    }

    crumps.prototype["bubbleItem"] = function (m)
    {
        var icon, item, text

        text = m.text
        icon = this.icons.file
        item = {tilde:text,path:this.filePath()}
        if (icon)
        {
            item.tilde = text + ' ' + icon.text
            item.fgAt = {}
            item.fgAt[1 + kseg.width(text) + 1] = icon.fg
        }
        if ((m.row != null ? m.row.spans : undefined))
        {
            item.spans = m.row.spans
        }
        else
        {
            item.segls = kseg.segls('/' + item.tilde)
        }
        return item
    }

    crumps.prototype["layout"] = function (x, y, w, h)
    {
        var icw, key, m, x0

        icw = this.iconWidth()
        m = this.measure(w - icw)
        x0 = x + icw
        this.box = [x,y,w,h]
        this.stale = false
        this.lay = m
        this.dropped = m.dropped
        this.cells.layout(x,y,w,h)
        this.crumbs.padLast = this.padLast
        this.crumbs.set((m.cw ? this.dirs.slice(m.dropped).join('/') : ''))
        this.crumbs.layout(x0,y,m.cw,1)
        key = `${m.text}|${this.value}|${this.fileStyle}|${(this.icons.file != null ? this.icons.file.text : undefined)}`
        if (key !== this.itemKey)
        {
            this.itemKey = key
            this.bubble.set((m.bw ? this.bubbleItem(m) : null))
        }
        return this.bubble.layout(x0 + m.cw,y,m.bw,1)
    }

    crumps.prototype["partAtCol"] = function (col)
    {
        var i, x

        x = this.iconWidth()
        if (col < x)
        {
            return null
        }
        if (this.lay.cw > 0)
        {
            for (i = this.dropped; i < this.dirs.length; i++)
            {
                x += 2 + kseg.width(this.dirs[i])
                if (col < x)
                {
                    return {dir:i}
                }
            }
        }
        if (this.lay.bw > 0 && col < x + this.lay.bw)
        {
            return {file:true}
        }
        return null
    }

    crumps.prototype["setCursorCol"] = function (cursorCol)
    {
        this.cursorCol = cursorCol
    }

    crumps.prototype["applyCursor"] = function ()
    {
        var part

        if ((this.cursorCol != null))
        {
            part = this.partAtCol(this.cursorCol)
            ;((part != null ? part.dir : undefined) != null) ? this.crumbs.hoverIndex = part.dir - this.dropped : delete this.crumbs.hoverIndex
            this.bubble.hover = (part != null ? part.file : undefined) === true
            return this.lit = true
        }
        else if (this.lit)
        {
            delete this.crumbs.hoverIndex
            this.bubble.hover = false
            return this.lit = false
        }
    }

    crumps.prototype["setSelected"] = function (selected = true)
    {
        return this.selected = selected
    }

    crumps.prototype["applySelected"] = function ()
    {
        if (this.selected)
        {
            this.crumbs.allHover = true
            this.bubble.hover = true
            return this.selLit = true
        }
        else if (this.selLit)
        {
            this.crumbs.allHover = false
            this.bubble.hover = false
            return this.selLit = false
        }
    }

    crumps.prototype["draw"] = function ()
    {
        var icon, seg, x

        if (this.hidden())
        {
            return
        }
        if (this.stale && this.box)
        {
            this.layout(...this.box)
        }
        this.applyCursor()
        this.applySelected()
        if (this.color.rule)
        {
            this.cells.fill_row(0,0,this.cells.cols - 1,'─',this.color.rule,this.color.bg)
        }
        if (icon = this.icons.front)
        {
            x = 0
            var list = _k_.list(kseg(icon.text))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                seg = list[_a_]
                this.cells.set(x,0,kseg.str(seg),icon.fg,this.color.empty)
                x += kseg.segWidth(seg)
            }
            this.cells.set(x,0,' ',icon.fg,this.color.empty)
        }
        this.crumbs.draw()
        return this.bubble.draw()
    }

    crumps.prototype["onCrumbsAction"] = function (action, path, extra)
    {
        var icw, index

        switch (action)
        {
            case 'click':
                if (!(this.crumbs.hoverIndex != null))
                {
                    return
                }
                return this.emit('action','dir',this.dirPath(this.dropped + this.crumbs.hoverIndex),extra)

            case 'enter':
            case 'leave':
                if (!((extra != null ? extra.index : undefined) != null))
                {
                    return
                }
                index = this.dropped + extra.index
                icw = this.iconWidth()
                return this.emit('action',action,this.dirPath(index),{index:index,cols:[extra.cols[0] + icw,extra.cols[1] + icw]})

        }

    }

    crumps.prototype["onBubbleAction"] = function (action, item)
    {
        if (action !== 'click')
        {
            return
        }
        return this.emit('action','file',this.filePath())
    }

    return crumps
})()

export default crumps;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3J1bXBzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvY3J1bXBzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07SUFBTTs7T0FDTixZQUFUOztPQUNTLGNBQVI7O09BQ1EsV0FBQTtPQUFLLGFBQUE7T0FBTyxhQUFBOzs7QUFFOUIsVUFBRDs7dUJBQVE7SUFnQkosUUFBQyxhQUNHLFNBQVUsSUFDVixNQUFVLElBQ1YsUUFBVSxJQUNWLFFBQVU7SUFFZCxRQUFDLG1CQUNHLFVBQVcsR0FBRyxHQUFHLElBQ2pCLE9BQVcsRUFBRSxJQUFJLEdBQ2pCLFNBQVcsSUFBSSxFQUFFLEdBQ2pCLFNBQVcsSUFBSSxJQUFJO2FBRXZCLFFBQUksUUFBUTs7UUFBVDtRQUFROzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OytDQUVELEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQyxhQUFhLE9BQU8sS0FBQyxVQUFVLEtBQUM7UUFDakMsS0FBQyxhQUFhLE9BQU8sS0FBQyxVQUFVLEtBQUM7UUFFakMsS0FBQyxPQUFPLFNBQVMsS0FBUSxNQUFNLE9BQU8sSUFBSTtRQUMxQyxLQUFDLE9BQU8sU0FBUyxLQUFRLE1BQU0sT0FBTyxJQUFJO1FBQzFDLEtBQUMsT0FBTyxTQUFTLFFBQVEsTUFBTSxPQUFPLElBQUk7UUFDMUMsS0FBQyxPQUFPLFNBQVMsS0FBUSxNQUFNLE9BQU8sS0FBSztRQUMzQyxLQUFDLE9BQU8sU0FBUyxRQUFRLE1BQU0sT0FBTyxLQUFLO1FBRTNDLEtBQUMsT0FBTyxrQkFBa0I7UUFDMUIsS0FBQyxPQUFPLEdBQUcsU0FBUyxLQUFDO1FBQ3JCLEtBQUMsT0FBTyxHQUFHLFNBQVMsS0FBQztRQUVyQixLQUFDLGNBQWMsS0FBQyxPQUFPLEtBQUM7UUFFeEIsS0FBQztRQUNELEtBQUMsUUFBYTtRQUNkLEtBQUM7UUFDRCxLQUFDLFVBQWE7UUFDZCxLQUFDLE9BQWEsR0FBRyxFQUFFLEdBQUcsRUFBRSxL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
