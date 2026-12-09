var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}}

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
        item = {path:this.file,type:'file'}
        this.row = diritem.row(item,true)
        this.syntax.setLines([this.row.text])
        return this.rounded = '' + this.row.text + ((this.dirty ? ' ●' : '')) + ''
    }

    titlefile.prototype["set"] = function (file, dirty = false)
    {
        if (this.file === _k_.trim(file) && this.dirty === dirty)
        {
            return
        }
        this.file = _k_.trim(file)
        this.dirty = dirty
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGVmaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxlZmlsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQU07O09BQ04sWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjtPQUFlLGNBQWY7O09BQ1EsV0FBWjs7O0FBRU4sYUFBRDs7MEJBQVc7YUFPUCxXQUFHLFFBQU87Ozs7a0RBRUEsT0FBTztRQUViLEtBQUMsU0FBUyxLQUFTLE1BQU0sTUFBTTtRQUMvQixLQUFDLFNBQVMsUUFBUyxNQUFNLE1BQU07UUFDL0IsS0FBQyxTQUFTLFFBQVMsTUFBTSxNQUFNO1FBRS9CLEtBQUMsY0FBYztRQUNmLEtBQUMsYUFBYTtRQUNkLEtBQUMsT0FBTyxvQkFBVTs7b0JBQU0sS0FBQyxjQUFELEtBQUMsSUFBSzs7UUFFOUIsS0FBQyxVQUFVOzs7eUJBRWY7Ozs7WUFFUyxLQUFDOzs7OztRQUlOLE1BQUssS0FBQyxRQUFRLEtBQUMsTUFBTSxRQUFRLEtBQUMsTUFBTTs0QkFFeEIsS0FBQzthQUFOOztZQUFIO3VCQUNHLEdBQU07O2dCQUNMLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxHQUFHLEdBQUcsS0FBQyxNQUFNOzs7O2dCQUU1QixLQUFLLEtBQUMsT0FBTyxTQUFTLElBQUUsRUFBRTtnQkFDMUIsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLEdBQUcsR0FBRztvQkFDdUIsS0FBQzs7b0JBQTdDLEtBQUMsTUFBTSwyQkFBMkIsRUFBRSxFQUFFOzs7O1lBRWEsS0FBQzs7bUJBQTVELEtBQUMsTUFBTSxJQUFJLEtBQUMsUUFBUSxTQUFPLEVBQUUsRUFBRSxJQUFJLE1BQU0sTUFBTSxNQUFNOzs7O3lCQUV6RDs7OztRQUVJLEtBQUMsaUJBQUQsS0FBQywwQkFBUTtRQUNULFFBQU8sS0FBSyxLQUFDLEtBQUssS0FBSztRQUN2QixLQUFDLE1BQU0sUUFBUSxJQUFJLEtBQUs7UUFDeEIsS0FBQyxPQUFPLFVBQVUsS0FBQyxJQUFJO2VBQ3ZCLEtBQUMsVUFBVSxNQUFNLEtBQUMsSUFBSSxTQUFRLEtBQUMsUUFBUSxPQUFPLE9BQU07Ozt5QkFFeEQsa0JBQUssTUFBSyxRQUFNOztZQUVQLEtBQUMsa0JBQWEsU0FBVSxLQUFDLFVBQVM7Ozs7UUFFdkMsS0FBQyxnQkFBYTtRQUNkLEtBQUMsUUFBUTtlQUNULEtBQUM7Ozt5QkFFTCxtQkFBTTs7UUFBUSxLQUFDLElBQUk7ZUFBTSxLQUFDLE1BQU0sT0FBTzs7O3lCQUV2QyxzQkFBUzs7OENBRUM7O2dCQUVDLE1BQU07O2lCQUVUO29CQUVPLEtBQUM7O29CQUNBLEtBQUMsS0FBSyxTQUFTLFFBQVEsS0FBQzs0QkFDdEIsT0FBTzs7Ozs7ZUFDckIsS0FBQzs7O1dBcEVSOzs7ZUFzRU0ifQ==
