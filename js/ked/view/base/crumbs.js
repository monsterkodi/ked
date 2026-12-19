var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}}

var crumbs

import kxk from "../../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let kseg = kxk.kseg

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import bubbles from "./bubbles.js"


crumbs = (function ()
{
    _k_.extend(crumbs, bubbles)
    function crumbs (screen, name)
    {
        this["onMouse"] = this["onMouse"].bind(this)
        this["onMouseLeave"] = this["onMouseLeave"].bind(this)
        this["show"] = this["show"].bind(this)
        crumbs.__super__.constructor.call(this,screen,name)
        this.pointerType = 'pointer'
        this.rounded = ''
        this.setColor('hover',theme.hover.bg)
        this.setColor('bg',theme.crumbs.bg)
        this.setColor('fg',theme.crumbs.fg)
    }

    crumbs.prototype["layout"] = function (x, y, w, h)
    {
        crumbs.__super__.layout.call(this,x,y,w,h)
    
        return this.adjustText()
    }

    crumbs.prototype["draw"] = function ()
    {
        var lsi

        if (this.hidden())
        {
            return
        }
        if (_k_.empty(this.rounded))
        {
            return
        }
        lsi = this.split.length - 1
        this.items = this.split.map((function (seg, si)
        {
            var bg, fg

            if (si === this.hoverIndex || this.allHover)
            {
                bg = this.color.hover
                if (this.allHover && si !== this.hoverIndex)
                {
                    bg = color.darken(bg,0.4 + 0.6 * (si + 1) / this.split.length)
                }
                fg = color.adjustForBackground(this.color.fg,bg)
            }
            else
            {
                bg = color.darken(this.color.bg,0.4 + 0.6 * (si + 1) / this.split.length)
                if (si < lsi)
                {
                    fg = color.darken(this.color.fg,_k_.min(1,(si + 3) / this.split.length))
                }
                else
                {
                    fg = color.brighten(this.color.fg)
                }
            }
            return {text:seg,fg:fg,bg:bg}
        }).bind(this))
        return crumbs.__super__.draw.call(this)
    }

    crumbs.prototype["splitIndexAtCol"] = function (col)
    {
        var si, sl

        sl = 0
        for (si = 0; si < this.split.length; si++)
        {
            sl += kseg.width(this.split[si]) + 2
            if (sl > col)
            {
                return si
            }
        }
        return this.split.length - 1
    }

    crumbs.prototype["colsAtSplitIndex"] = function (idx)
    {
        var ei, i, si

        si = ei = 0
        for (i = 0; i <= idx; i++)
        {
            if (i < idx)
            {
                si += kseg.width(this.split[i]) + 2
            }
            ei += kseg.width(this.split[i]) + 2
        }
        return [si,ei]
    }

    crumbs.prototype["pathAtSplitIndex"] = function (idx)
    {
        var path

        path = slash.path(...this.split.slice(0, typeof idx === 'number' ? idx+1 : Infinity))
        path = slash.path(this.root,path)
        if (!(_k_.in(path[0],'~/')))
        {
            path = '/' + path
        }
        return path
    }

    crumbs.prototype["adjustText"] = function ()
    {
        var padding, _85_14_

        if (this.hidden())
        {
            return
        }
        this.path = ((_85_14_=this.path) != null ? _85_14_ : '')
        if (this.path === '')
        {
            this.rounded = ''
            return
        }
        this.split = slash.split(this.path)
        if (!this.dotlessRelative)
        {
            if (!(_k_.in(this.split[0],'~/.')))
            {
                this.split.unshift('/')
            }
        }
        this.root = []
        this.rounded = this.split.join(' ')
        while (this.split.length > 1 && kseg.width(this.rounded) > this.cells.cols - 2)
        {
            this.root.push(this.split.shift())
            this.rounded = this.split.join(' ')
        }
        this.root = this.root.join('/')
        padding = (this.padLast ? _k_.lpad(this.cells.cols - 2 - kseg.width(this.rounded)) : '')
        return this.rounded = '' + this.rounded + padding + ''
    }

    crumbs.prototype["set"] = function (path)
    {
        this.cells.rows = 1
        this.path = _k_.trim(path)
        return this.adjustText()
    }

    crumbs.prototype["show"] = function (path)
    {
        return this.set(slash.tilde(path))
    }

    crumbs.prototype["visible"] = function ()
    {
        return this.cells.rows > 0
    }

    crumbs.prototype["onMouseLeave"] = function (event)
    {
        var index

        index = this.hoverIndex
        return this.emit('action','leave',this.pathAtSplitIndex(index),{index:index,cols:this.colsAtSplitIndex(index)})
    }

    crumbs.prototype["onMouse"] = function (event)
    {
        var col, index, path, row, si

        ;[col,row] = this.eventCell(event)
        crumbs.__super__.onMouse.call(this,event)
        if (!this.hover)
        {
            if ((this.hoverIndex != null))
            {
                delete this.hoverIndex
                return true
            }
            return
        }
        switch (event.type)
        {
            case 'press':
                si = this.splitIndexAtCol(col)
                if ((0 <= this.hoverIndex && this.hoverIndex < this.split.length))
                {
                    path = this.pathAtSplitIndex(this.hoverIndex)
                    this.emit('action','click',path,event)
                }
                return {redraw:true}

            case 'move':
                index = this.splitIndexAtCol(col)
                if (this.hoverIndex !== index)
                {
                    this.hoverIndex = index
                    this.emit('action','enter',this.pathAtSplitIndex(index),{index:index,cols:this.colsAtSplitIndex(index)})
                    return {redraw:true}
                }
                break
        }

        return this.hover
    }

    return crumbs
})()

export default crumbs;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3J1bWJzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvY3J1bWJzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQU07SUFBTTtJQUFLOztPQUNYLFlBQVQ7T0FBZSxZQUFmOztPQUNTLGNBQUE7OztBQUNsQixVQUFEOzt1QkFBUTthQVFKLFFBQUcsUUFBTzs7Ozs7K0NBRUEsT0FBTztRQUViLEtBQUMsY0FBYztRQUNmLEtBQUMsVUFBVTtRQUVYLEtBQUMsU0FBUyxRQUFTLE1BQU0sTUFBTTtRQUMvQixLQUFDLFNBQVMsS0FBUyxNQUFNLE9BQU87UUFDaEMsS0FBQyxTQUFTLEtBQVMsTUFBTSxPQUFPOzs7c0JBRXBDLHFCQUFRLEdBQUUsR0FBRSxHQUFFOzswQ0FFSixFQUFFLEVBQUUsRUFBRTs7ZUFFWixLQUFDOzs7c0JBRUw7Ozs7WUFFVSxLQUFDOzs7O3NCQUNLLEtBQUM7Ozs7UUFFYixNQUFNLEtBQUMsTUFBTSxTQUFPO1FBRXBCLEtBQUMsUUFBUSxLQUFDLE1BQU0sZUFBSyxLQUFJOzs7O2dCQUVsQixPQUFNLEtBQUMsY0FBYyxLQUFDOztnQkFDckIsS0FBSyxLQUFDLE1BQU07b0JBQzBDLEtBQUMsWUFBYSxPQUFNLEtBQUM7O29CQUEzRSxLQUFLLE1BQU0sT0FBTyxHQUFHLE1BQUksT0FBSyxLQUFHLEtBQUcsS0FBQyxNQUFNOztnQkFDM0MsS0FBSyxNQUFNLG9CQUFvQixLQUFDLE1BQU0sR0FBRzs7OztnQkFFekMsS0FBSyxNQUFNLE9BQU8sS0FBQyxNQUFNLEdBQUcsTUFBSSxPQUFLLEtBQUcsS0FBRyxLQUFDLE1BQU07b0JBQy9DLEtBQUs7O29CQUNKLEtBQUssTUFBTSxPQUFPLEtBQUMsTUFBTSxXQUFPLEdBQUcsS0FBRyxLQUFHLEtBQUMsTUFBTTs7OztvQkFFaEQsS0FBSyxNQUFNLFNBQVMsS0FBQyxNQUFNOzs7b0JBRW5DLEtBQUssSUFBSSxHQUFHLEdBQUcsR0FBRzs7Ozs7c0JBSTFCLDhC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
