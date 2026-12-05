var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}}

var titlefile

import kxk from "../../../kxk.js"
let slash = kxk.slash
let post = kxk.post

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import syntax from "../../util/syntax.js"

import view from "../base/view.js"

import diritem from "../colmns/diritem.js"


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
        var _66_14_

        this.file = ((_66_14_=this.file) != null ? _66_14_ : '')
        this.pars = slash.parse(this.file)
        this.syntax.clear()
        this.syntax.setLines(['/' + this.pars.file])
        return this.rounded = '' + this.symbol() + ' ' + this.pars.file + ''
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGVmaWxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxlZmlsZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQU07O09BQ04sWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjs7T0FDUSxXQUFaOztPQUNZLGNBQVo7OztBQUVOLGFBQUQ7OzBCQUFXO2FBR1AsV0FBRyxRQUFPOzs7O2tEQUVBLE9BQU87UUFFYixLQUFDLFNBQVMsS0FBUyxNQUFNLE1BQU07UUFDL0IsS0FBQyxTQUFTLFFBQVMsTUFBTSxNQUFNO1FBQy9CLEtBQUMsU0FBUyxRQUFTLE1BQU0sTUFBTTtRQUUvQixLQUFDLGNBQWM7UUFDZixLQUFDLGFBQWE7UUFDZCxLQUFDLE9BQU8sT0FBTztRQUVmLEtBQUMsVUFBVTs7O3lCQUVmOzs7O1lBRVMsS0FBQzs7Ozs7UUFJTixNQUFLLEtBQUMsUUFBUSxLQUFDLE1BQU0sUUFBUSxLQUFDLE1BQU07NEJBRXhCLEtBQUM7YUFBTjs7WUFBSDt1QkFDRyxHQUFNOztnQkFDTCxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsR0FBRyxHQUFHLEtBQUMsTUFBTTs7OztnQkFFNUIsS0FBSyxLQUFDLFVBQVU7Z0JBQ2hCLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxHQUFHLEdBQUc7b0JBQ3VCLEtBQUM7O29CQUE3QyxLQUFDLE1BQU0sMkJBQTJCLEVBQUUsRUFBRTs7Ozs7O3lCQUVsRDs7ZUFBVyxRQUFRLFFBQU8sS0FBSyxLQUFDOzs7eUJBRWhDLHdCQUFXOzs7O1FBRVAsTUFBTSxNQUFNLElBQUksS0FBQztRQUNqQixNQUFNLE1BQU07WUFFVCxRQUFRLE9BQU8sS0FBQyxTQUFVLElBQUk7O29CQUMzQixNQUFLLElBQUksSUFBSSxZQUFZLElBQUk7O2FBRTVCLElBQUksVUFBUTs7WUFDZixLQUFLLEtBQUMsT0FBTyxTQUFTLElBQUUsRUFBRTtvQkFDeEIsTUFBSyxJQUFJLE1BQU0sT0FBTyxHQUFHLE9BQU87O1lBRW5DLE1BQUs7O21CQUNGLElBQUksZUFBYTs7UUFFdkIsTUFBTSxLQUFDLEtBQUssS0FBSyxZQUFZO1lBQzFCLE9BQU8sS0FBTSxJQUFFLEtBQUs7O21CQUNqQixJQUFJLGNBQVk7O2VBRXRCLElBQUksVUFBUTs7O3lCQUVoQjs7OztRQUVJLEtBQUMsaUJBQUQsS0FBQywwQkFBUTtRQUNULEtBQUMsT0FBTyxNQUFNLE1BQU0sS0FBQztRQUNyQixLQUFDLE9BQU87UUFDUixLQUFDLE9BQU8sVUFBVSxNQUFJLEtBQUMsS0FBSztlQUM1QixLQUFDLFVBQVUsTUFBTSxLQUFDLFdBQVcsTUFBTSxLQUFDLEtBQUssT0FBTzs7O3lCQUVwRCxrQkFBSzs7WUFFSSxLQUFDLGtCQUFhOzs7O1FBRW5CLEtBQUMsZ0JBQVk7ZUFDYixLQUFDOzs7eUJBRUwsbUJBQU07O1FBQVEsS0FBQyxJQUFJO2VBQU0sS0FBQyxNQUFNLE9BQU87Ozt5QkFFdkMsc0JBQVM7OzhDQUVDOztnQkFFQyxNQUFNOztpQkFFVDtvQkFFTyxLQUFDOztvQkFDQSxLQUFDLEtBQUssU0FBUyxRQUFRLEtBQUM7NEJBQ3RCLE9BQU87Ozs7O2VBQ3JCLEtBQUM7OztXQXBGUjs7O2VBc0ZNIn0=
//# sourceURL=../../../../kode/ked/view/title/titlefile.kode
