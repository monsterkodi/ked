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
        this.syntax.setExt('noon')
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
                fg = this.charColor(x)
                this.cells.set(x,0,ch,fg,bg)
                if (this.hover)
                {
                    this.cells.adjustContrastForHighlight(x,0,bg)
                }
            }
        }
    }

    titlefile.prototype["symbol"] = function ()
    {
        return diritem.symbol({path:this.file})
    }

    titlefile.prototype["charColor"] = function (x)
    {
        var dot, ext, fg, syn

        ext = slash.ext(this.file)
        syn = theme.syntax
        if (diritem.isTest(this.file) && syn.test_icon)
        {
            return (x === 1 ? syn.test_icon : syn.test_name)
        }
        if (!syn['file_' + ext])
        {
            fg = this.syntax.getColor(x - 2,0)
            return (x === 1 ? color.darken(fg,0.6) : fg)
        }
        if (x === 1)
        {
            return syn['file_icon_' + ext]
        }
        dot = this.pars.file.lastIndexOf('.')
        if (dot >= 0 && x - 3 >= dot)
        {
            return syn['file_ext_' + ext]
        }
        return syn['file_' + ext]
    }

    titlefile.prototype["adjustText"] = function ()
    {
        var _65_14_

        this.file = ((_65_14_=this.file) != null ? _65_14_ : '')
        this.pars = slash.parse(this.file)
        this.syntax.clear()
        this.syntax.setLines(['/' + this.pars.file])
        return this.rounded = '' + diritem.iconSpace(this.symbol()) + this.pars.file + ''
    }

    titlefile.prototype["set"] = function (file)
    {
        if (this.file === _k_.trim(file))
        {
            return
        }
        this.file = _k_.trim(file)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGVmaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxlZmlsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQU07O09BQ04sWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjtPQUFlLGNBQWY7O09BQ1EsV0FBWjs7O0FBRU4sYUFBRDs7MEJBQVc7YUFHUCxXQUFHLFFBQU87Ozs7a0RBRUEsT0FBTztRQUViLEtBQUMsU0FBUyxLQUFTLE1BQU0sTUFBTTtRQUMvQixLQUFDLFNBQVMsUUFBUyxNQUFNLE1BQU07UUFDL0IsS0FBQyxTQUFTLFFBQVMsTUFBTSxNQUFNO1FBRS9CLEtBQUMsY0FBYztRQUNmLEtBQUMsYUFBYTtRQUNkLEtBQUMsT0FBTyxPQUFPO1FBRWYsS0FBQyxVQUFVOzs7eUJBRWY7Ozs7WUFFUyxLQUFDOzs7OztRQUlOLE1BQUssS0FBQyxRQUFRLEtBQUMsTUFBTSxRQUFRLEtBQUMsTUFBTTs0QkFFeEIsS0FBQzthQUFOOztZQUFIO3VCQUNHLEdBQU07O2dCQUNMLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxHQUFHLEdBQUcsS0FBQyxNQUFNOzs7O2dCQUU1QixLQUFLLEtBQUMsVUFBVTtnQkFDaEIsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLEdBQUcsR0FBRztvQkFDdUIsS0FBQzs7b0JBQTdDLEtBQUMsTUFBTSwyQkFBMkIsRUFBRSxFQUFFOzs7Ozs7eUJBRWxEOztlQUFXLFFBQVEsUUFBTyxLQUFLLEtBQUM7Ozt5QkFFaEMsd0JBQVc7Ozs7UUFFUCxNQUFNLE1BQU0sSUFBSSxLQUFDO1FBQ2pCLE1BQU0sTUFBTTtZQUVULFFBQVEsT0FBTyxLQUFDLFNBQVUsSUFBSTs7b0JBQzNCLE1BQUssSUFBSSxJQUFJLFlBQVksSUFBSTs7YUFFNUIsSUFBSSxVQUFROztZQUNmLEtBQUssS0FBQyxPQUFPLFNBQVMsSUFBRSxFQUFFO29CQUN4QixNQUFLLElBQUksTUFBTSxPQUFPLEdBQUcsT0FBTzs7WUFFbkMsTUFBSzs7bUJBQ0YsSUFBSSxlQUFhOztRQUV2QixNQUFNLEtBQUMsS0FBSyxLQUFLLFlBQVk7WUFDMUIsT0FBTyxLQUFNLElBQUUsS0FBSzs7bUJBQ2pCLElBQUksY0FBWTs7ZUFFdEIsSUFBSSxVQUFROzs7eUJBRWhCOzs7O1FBRUksS0FBQyxpQkFBRCxLQUFDLDBCQUFRO1FBQ1QsS0FBQyxPQUFPLE1BQU0sTUFBTSxLQUFDO1FBQ3JCLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTyxVQUFVLE1BQUksS0FBQyxLQUFLO2VBQzVCLEtBQUMsVUFBVSxNQUFNLFFBQVEsVUFBVSxLQUFDLFlBQVksS0FBQyxLQUFLLE9BQU87Ozt5QkFFakUsa0JBQUs7O1lBRUksS0FBQyxrQkFBYTs7OztRQUVuQixLQUFDLGdCQUFZO2VBQ2IsS0FBQzs7O3lCQUVMLG1CQUFNOztRQUFRLEtBQUMsSUFBSTtlQUFNLEtBQUMsTUFBTSxPQUFPOzs7eUJBRXZDLHNCQUFTOzs4Q0FFQzs7Z0JBRUMsTUFBTTs7aUJBRVQ7b0JBRU8sS0FBQzs7b0JBQ0EsS0FBQyxLQUFLLFNBQVMsUUFBUSxLQUFDOzRCQUN0QixPQUFPOzs7OztlQUNyQixLQUFDOzs7V0FwRlI7OztlQXNGTSJ9
//# sourceURL=../../../../kode/ked/view/title/titlefile.kode
