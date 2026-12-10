var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}}

var titlefile

import kxk from "../../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let kseg = kxk.kseg

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import syntax from "../../util/syntax.js"
import diritem from "../../util/diritem.js"

import view from "../base/view.js"


titlefile = (function ()
{
    _k_.extend(titlefile, view)
    function titlefile (screen, name)
    {
        this["onMouse"] = this["onMouse"].bind(this)
        this["show"] = this["show"].bind(this)
        titlefile.__super__.constructor.call(this,screen,name)
        this.setColor('bg',theme.title.bg)
        this.setColor('empty',theme.title.empty)
        this.setColor('hover',theme.hover.bg)
        this.pointerType = 'pointer'
        this.syntax = new syntax
        this.syntax.setSpans((function (y)
        {
            return (this.row != null ? this.row.spans : undefined)
        }).bind(this))
        this.rounded = ''
    }

    titlefile.prototype["draw"] = function ()
    {
        var bg, ch, fg, x

        if (this.hidden())
        {
            return
        }
        titlefile.__super__.draw.call(this)
        bg = (this.hover ? this.color.hover : this.color.bg)
        var list = _k_.list(kseg(this.rounded))
        for (x = 0; x < list.length; x++)
        {
            ch = list[x]
            if (_k_.in(ch,''))
            {
                this.cells.set(x,0,ch,bg,this.color.empty)
            }
            else
            {
                fg = this.syntax.getColor(x - 1,0)
                this.cells.set(x,0,ch,fg,bg)
                if (this.hover)
                {
                    this.cells.adjustContrastForHighlight(x,0,bg)
                }
            }
        }
        if (this.dirty)
        {
            return this.cells.set(this.width - 2,0,'●',theme.title.dirty,bg)
        }
    }

    titlefile.prototype["adjustText"] = function ()
    {
        var item, segs, _48_14_

        this.file = ((_48_14_=this.file) != null ? _48_14_ : '')
        item = {path:((!_k_.empty((this.ext)) ? `${this.file}.${this.ext}` : this.file)),type:'file'}
        this.row = diritem.row(item,false)
        this.text = this.row.text
        segs = kseg(this.text)
        if (this.limit && segs.length > this.limit)
        {
            this.text = kseg.str(segs.slice(0,this.limit - 1)) + '…'
        }
        this.syntax.setLines([this.row.text])
        this.width = kseg(this.text).length + 2 + ((this.dirty ? 2 : 0))
        return this.rounded = '' + this.text + ((this.dirty ? ' ●' : '')) + ''
    }

    titlefile.prototype["set"] = function (file, dirty = false, ext = '')
    {
        if (this.file === _k_.trim(file) && this.dirty === dirty && this.ext === ext)
        {
            return
        }
        this.file = _k_.trim(file)
        this.dirty = dirty
        this.ext = ext
        return this.adjustText()
    }

    titlefile.prototype["setLimit"] = function (limit)
    {
        if (this.limit === limit)
        {
            return
        }
        this.limit = limit
        return this.adjustText()
    }

    titlefile.prototype["show"] = function (file)
    {
        this.set(file)
        return this.cells.rows = 1
    }

    titlefile.prototype["onMouse"] = function (event)
    {
        titlefile.__super__.onMouse.call(this,event)
    
        switch (event.type)
        {
            case 'press':
                if (this.hover)
                {
                    this.emit('action','click',this.file)
                    return {redraw:true}
                }
                break
        }

        return this.hover
    }

    return titlefile
})()

export default titlefile;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGVmaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxlZmlsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQU07SUFBSzs7T0FDWCxZQUFUO09BQWUsWUFBZjs7T0FDUyxhQUFSO09BQWUsY0FBZjs7T0FDUSxXQUFaOzs7QUFFTixhQUFEOzswQkFBVzthQU9QLFdBQUcsUUFBTzs7OztrREFFQSxPQUFPO1FBRWIsS0FBQyxTQUFTLEtBQVMsTUFBTSxNQUFNO1FBQy9CLEtBQUMsU0FBUyxRQUFTLE1BQU0sTUFBTTtRQUMvQixLQUFDLFNBQVMsUUFBUyxNQUFNLE1BQU07UUFFL0IsS0FBQyxjQUFjO1FBQ2YsS0FBQyxhQUFhO1FBQ2QsS0FBQyxPQUFPLG9CQUFVOztvQkFBTSxLQUFDLGNBQUQsS0FBQyxJQUFLOztRQUU5QixLQUFDLFVBQVU7Ozt5QkFFZjs7OztZQUVTLEtBQUM7Ozs7O1FBSU4sTUFBSyxLQUFDLFFBQVEsS0FBQyxNQUFNLFFBQVEsS0FBQyxNQUFNOzRCQUV4QixLQUFLLEtBQUM7YUFBWDs7WUFBSDt1QkFDRyxHQUFNOztnQkFDTCxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsR0FBRyxHQUFHLEtBQUMsTUFBTTs7OztnQkFFNUIsS0FBSyxLQUFDLE9BQU8sU0FBUyxJQUFFLEVBQUU7Z0JBQzFCLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxHQUFHLEdBQUc7b0JBQ3VCLEtBQUM7O29CQUE3QyxLQUFDLE1BQU0sMkJBQTJCLEVBQUUsRUFBRTs7OztZQUVJLEtBQUM7O21CQUFuRCxLQUFDLE1BQU0sSUFBSSxLQUFDLFFBQU0sRUFBRSxFQUFFLElBQUksTUFBTSxNQUFNLE1BQU07Ozs7eUJBRWhEOzs7O1FBRUksS0FBQyxpQkFBRCxLQUFDLDBCQUFRO1FBQ1QsUUFBTyxtQkFBWSxLQUFDLFdBQVUsS0FBQyxRQUFRLEtBQUMsUUFBUSxLQUFDLE9BQU0sS0FBSztRQUM1RCxLQUFDLE1BQU0sUUFBUSxJQUFJLEtBQUs7UUFDeEIsS0FBQyxPQUFPLEtBQUMsSUFBSTtRQUNiLE9BQVEsS0FBSyxLQUFDO1lBQ29DLEtBQUMsU0FBVSxLQUFLLFNBQVMsS0FBQzs7WUFBNUUsS0FBQyxPQUFPLEtBQUssSUFBSSxLQUFLLE1BQU0sRUFBRSxLQUFDLFFBQU0sTUFBTTs7UUFDM0MsS0FBQyxPQUFPLFVBQVUsS0FBQyxJQUFJO1FBQ3ZCLEtBQUMsUUFBUSxLQUFLLEtBQUMsTUFBTSxTQUFTLE1BQUssS0FBQyxRQUFRLElBQUk7ZUFDaEQsS0FBQyxVQUFVLE1BQU0sS0FBQyxTQUFRLEtBQUMsUUFBUSxPQUFPLE9BQU07Ozt5QkFFcEQsa0JBQUssTUFBSyxRQUFNLE9BQU0sTUFBSTs7WUFFakIsS0FBQyxrQkFBYSxTQUFVLEtBQUMsVUFBUyxTQUFVLEtBQUMsUUFBTzs7OztRQUV6RCxLQUFDLGdCQUFhO1FBQ2QsS0FBQyxRQUFRO1FBQ1QsS0FBQyxNQUFRO2VBQ1QsS0FBQzs7O3lCQUVMLHVCQUFVOztZQUVELEtBQUMsVUFBUzs7OztRQUVmLEtBQUMsUUFBUTtlQUNULEtBQUM7Ozt5QkFFTCxtQkFBTTs7UUFBUSxLQUFDLElBQUk7ZUFBTSxLQUFDLE1BQU0sT0FBTzs7O3lCQUV2QyxzQkFBUzs7OENBRUM7O2dCQUVDLE1BQU07O2lCQUVUO29CQUVPLEtBQUM7O29CQUNBLEtBQUMsS0FBSyxTQUFTLFFBQVEsS0FBQzs0QkFDdEIsT0FBTzs7Ozs7ZUFDckIsS0FBQzs7O1dBaEZSOzs7ZUFrRk0ifQ==
