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
    function crumps (screen, name)
    {
        this["onBubbleAction"] = this["onBubbleAction"].bind(this)
        this["onCrumbsAction"] = this["onCrumbsAction"].bind(this)
        this["draw"] = this["draw"].bind(this)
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
        this["fileRow"] = this["fileRow"].bind(this)
        this["dirsWidth"] = this["dirsWidth"].bind(this)
        this["iconWidth"] = this["iconWidth"].bind(this)
        this["filePath"] = this["filePath"].bind(this)
        this["dirPath"] = this["dirPath"].bind(this)
        this["resolve"] = this["resolve"].bind(this)
        this["set"] = this["set"].bind(this)
        this["setIcon"] = this["setIcon"].bind(this)
        this["setColor"] = this["setColor"].bind(this)
        crumps.__super__.constructor.call(this,screen,name)
        this.crumbs = new crumbs(screen,`${this.name}_crumbs`)
        this.bubble = new bubble(screen,`${this.name}_bubble`)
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
        var dir

        this.value = _k_.trim((path != null ? path : ''))
        this.label = (opt != null ? opt.label : undefined)
        this.abs = this.value[0] === '/'
        this.itemKey = null
        dir = (this.dirOnly ? this.value : slash.dir(this.value))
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
        var name, _97_22_

        if (this.dirOnly || (_k_.empty((this.label)) && _k_.empty((this.file))))
        {
            return null
        }
        name = ((_97_22_=this.label) != null ? _97_22_ : this.file)
        if (this.fileStyle === 'row')
        {
            return diritem.row({path:name,type:'file',false:false})
        }
        return {text:name}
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
        this.lay = m
        this.dropped = m.dropped
        this.cells.layout(x,y,w,h)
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

    crumps.prototype["draw"] = function ()
    {
        var icon, seg, x

        if (this.hidden())
        {
            return
        }
        this.applyCursor()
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
                this.cells.set(x,0,kseg.str(seg),icon.fg,this.color.bg)
                x += kseg.segWidth(seg)
            }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3J1bXBzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvY3J1bXBzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07SUFBTTs7T0FDTixZQUFUOztPQUNTLGNBQVI7O09BQ1EsV0FBQTtPQUFLLGFBQUE7T0FBTyxhQUFBOzs7QUFFOUIsVUFBRDs7dUJBQVE7YUFnQkosUUFBRyxRQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7K0NBRUEsT0FBTztRQUViLEtBQUMsYUFBYSxPQUFPLFVBQVUsS0FBQztRQUNoQyxLQUFDLGFBQWEsT0FBTyxVQUFVLEtBQUM7UUFFaEMsS0FBQyxPQUFPLGtCQUFrQjtRQUMxQixLQUFDLE9BQU8sR0FBRyxTQUFTLEtBQUM7UUFDckIsS0FBQyxPQUFPLEdBQUcsU0FBUyxLQUFDO1FBRXJCLEtBQUMsY0FBYyxLQUFDLE9BQU8sS0FBQztRQUV4QixLQUFDO1FBQ0QsS0FBQyxRQUFhO1FBQ2QsS0FBQztRQUNELEtBQUMsVUFBYTtRQUNkLEtBQUMsT0FBYSxHQUFHLEVBQUUsR0FBRyxFQUFFLEtBQUs7UUFDN0IsS0FBQyxZQUFhO1FBQ2QsS0FBQyxNQUFhOzs7SUFFbEIsUUFBQywwQkFBYTs7ZUFBUSxNQUFNLE1BQU0sTUFBTSxJQUFJLE9BQU8sUUFBUSxNQUFNLEtBQUs7OztJQUV0RSxRQUFDLDBCQUFhOztlQUFRLE9BQU8sWUFBWSxNQUFNLGNBQUs7O3VCQUFVO1dBQU0sS0FBSzs7O0lBRXpFLFFBQUMsd0JBQVc7O2VBQVEsS0FBSyxNQUFNLE9BQU8sWUFBWSxTQUFTLEtBQUssTUFBTSxNQUFNLEtBQUssU0FBUzs7O3NCQUUxRix1QkFBVSxLQUFJOztZQUVQLFFBQU87O1lBQ04sS0FBQyxPQUFPLFNBQVMsUUFBUTtZQUN6QixLQUFDLE9BQU8sU0FBUyxRQUFROzttREFFdkIsSUFBSTs7O3NCQUVkLHNCQUFTLE9BQU0sTUFBSzs7dUJBRVA7O1lBQ0wsS0FBQyxNQUFNLFVBQVMsS0FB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
