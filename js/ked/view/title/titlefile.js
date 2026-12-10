var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}}

var titlefile

import kxk from "../../../kxk.js"
let slash = kxk.slash
let post = kxk.post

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
        var list = _k_.list(this.rounded)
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
            return this.cells.set(this.rounded.length - 2,0,'●',theme.title.dirty,bg)
        }
    }

    titlefile.prototype["adjustText"] = function ()
    {
        var item, _48_14_

        this.file = ((_48_14_=this.file) != null ? _48_14_ : '')
        item = {path:((!_k_.empty((this.ext)) ? `${this.file}.${this.ext}` : this.file)),type:'file'}
        this.row = diritem.row(item,false)
        this.text = this.row.text
        if (this.limit && this.text.length > this.limit)
        {
            this.text = this.text.slice(0, this.limit - 1) + '…'
        }
        this.syntax.setLines([this.row.text])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGVmaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxlZmlsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQU07O09BQ04sWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjtPQUFlLGNBQWY7O09BQ1EsV0FBWjs7O0FBRU4sYUFBRDs7MEJBQVc7YUFPUCxXQUFHLFFBQU87Ozs7a0RBRUEsT0FBTztRQUViLEtBQUMsU0FBUyxLQUFTLE1BQU0sTUFBTTtRQUMvQixLQUFDLFNBQVMsUUFBUyxNQUFNLE1BQU07UUFDL0IsS0FBQyxTQUFTLFFBQVMsTUFBTSxNQUFNO1FBRS9CLEtBQUMsY0FBYztRQUNmLEtBQUMsYUFBYTtRQUNkLEtBQUMsT0FBTyxvQkFBVTs7b0JBQU0sS0FBQyxjQUFELEtBQUMsSUFBSzs7UUFFOUIsS0FBQyxVQUFVOzs7eUJBRWY7Ozs7WUFFUyxLQUFDOzs7OztRQUlOLE1BQUssS0FBQyxRQUFRLEtBQUMsTUFBTSxRQUFRLEtBQUMsTUFBTTs0QkFFeEIsS0FBQzthQUFOOztZQUFIO3VCQUNHLEdBQU07O2dCQUNMLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxHQUFHLEdBQUcsS0FBQyxNQUFNOzs7O2dCQUU1QixLQUFLLEtBQUMsT0FBTyxTQUFTLElBQUUsRUFBRTtnQkFDMUIsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLEdBQUcsR0FBRztvQkFDdUIsS0FBQzs7b0JBQTdDLEtBQUMsTUFBTSwyQkFBMkIsRUFBRSxFQUFFOzs7O1lBRWEsS0FBQzs7bUJBQTVELEtBQUMsTUFBTSxJQUFJLEtBQUMsUUFBUSxTQUFPLEVBQUUsRUFBRSxJQUFJLE1BQU0sTUFBTSxNQUFNOzs7O3lCQUV6RDs7OztRQUVJLEtBQUMsaUJBQUQsS0FBQywwQkFBUTtRQUNULFFBQU8sbUJBQVksS0FBQyxXQUFVLEtBQUMsUUFBUSxLQUFDLFFBQVEsS0FBQyxPQUFNLEtBQUs7UUFDNUQsS0FBQyxNQUFNLFFBQVEsSUFBSSxLQUFLO1FBQ3hCLEtBQUMsT0FBTyxLQUFDLElBQUk7WUFDd0IsS0FBQyxTQUFVLEtBQUMsS0FBSyxTQUFTLEtBQUM7O1lBQWhFLEtBQUMsT0FBTyxLQUFDLFdBQUssR0FBSSxLQUFDLFFBQU0sS0FBSzs7UUFDOUIsS0FBQyxPQUFPLFVBQVUsS0FBQyxJQUFJO2VBQ3ZCLEtBQUMsVUFBVSxNQUFNLEtBQUMsU0FBUSxLQUFDLFFBQVEsT0FBTyxPQUFNOzs7eUJBRXBELGtCQUFLLE1BQUssUUFBTSxPQUFNLE1BQUk7O1lBRWpCLEtBQUMsa0JBQWEsU0FBVSxLQUFDLFVBQVMsU0FBVSxLQUFDLFFBQU87Ozs7UUFFekQsS0FBQyxnQkFBYTtRQUNkLEtBQUMsUUFBUTtRQUNULEtBQUMsTUFBUTtlQUNULEtBQUM7Ozt5QkFFTCx1QkFBVTs7WUFFRCxLQUFDLFVBQVM7Ozs7UUFFZixLQUFDLFFBQVE7ZUFDVCxLQUFDOzs7eUJBRUwsbUJBQU07O1FBQVEsS0FBQyxJQUFJO2VBQU0sS0FBQyxNQUFNLE9BQU87Ozt5QkFFdkMsc0JBQVM7OzhDQUVDOztnQkFFQyxNQUFNOztpQkFFVDtvQkFFTyxLQUFDOztvQkFDQSxLQUFDLEtBQUssU0FBUyxRQUFRLEtBQUM7NEJBQ3RCLE9BQU87Ozs7O2VBQ3JCLEtBQUM7OztXQTlFUjs7O2VBZ0ZNIn0=
