var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var bubble

import kxk from "../../../kxk.js"
let slash = kxk.slash
let kseg = kxk.kseg

import theme from "../../theme/theme.js"

import syntax from "../../util/syntax.js"

import view from "../base/view.js"


bubble = (function ()
{
    _k_.extend(bubble, view)
    function bubble (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["onMouse"] = this["onMouse"].bind(this)
        this["onMouseEnter"] = this["onMouseEnter"].bind(this)
        bubble.__super__.constructor.call(this,this.screen,this.name)
        this.pointerType = 'pointer'
        this.syntax = new syntax
        this.syntax.setExt('noon')
        this.rounded = ''
        this.setColor('bg',theme.hover.blur)
        this.setColor('hover',theme.hover.bg)
        this.setColor('empty',theme.editor.bg)
    }

    bubble.prototype["draw"] = function ()
    {
        var bg, ch, fg, x, _42_26_, _42_32_, _42_37_

        if (this.hidden())
        {
            return
        }
        bubble.__super__.draw.call(this)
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
                fg = ((_42_37_=((_42_26_=this.item) != null ? (_42_32_=_42_26_.fgAt) != null ? _42_32_[x] : undefined : undefined)) != null ? _42_37_ : this.syntax.getColor(x,0))
                this.cells.set(x,0,ch,fg,bg)
                if (this.hover)
                {
                    this.cells.adjustContrastForHighlight(x,0,bg)
                }
            }
        }
    }

    bubble.prototype["set"] = function (item)
    {
        this.item = item
    
        var spans, _57_46_

        if (_k_.empty(this.item))
        {
            return this.rounded = ''
        }
        else
        {
            if (this.item.spans)
            {
                spans = this.item.spans.map(function (s)
                {
                    return {start:s.start + 1,length:s.length,clss:s.clss}
                })
                this.syntax.setSpans(function (y)
                {
                    return spans
                })
                this.syntax.setSegls([kseg(' ' + this.item.tilde)])
            }
            else
            {
                ;(typeof this.syntax.setSpans === "function" ? this.syntax.setSpans(null) : undefined)
                ;(typeof this.syntax.setSegls === "function" ? this.syntax.setSegls(((_57_46_=this.item.segls) != null ? _57_46_ : [kseg(item.tilde)])) : undefined)
            }
            return this.rounded = '' + this.item.tilde + ''
        }
    }

    bubble.prototype["onMouseEnter"] = function (event)
    {
        this.emit('action','enter')
        return bubble.__super__.onMouseEnter.call(this,event)
    }

    bubble.prototype["onMouse"] = function (event)
    {
        bubble.__super__.onMouse.call(this,event)
    
        switch (event.type)
        {
            case 'press':
                if (this.hover)
                {
                    this.emit('action','click',this.item)
                    return {redraw:true}
                }
                break
        }

        return this.hover
    }

    return bubble
})()

export default bubble;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnViYmxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvYnViYmxlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQU07SUFBTTs7T0FDTixZQUFUOztPQUNTLGFBQVI7O09BQ1EsV0FBWjs7O0FBQ04sVUFBRDs7dUJBQVE7YUFVSixRQUFJLFFBQVE7O1FBQVQ7UUFBUTs7OzsrQ0FFRCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUMsY0FBYztRQUNmLEtBQUMsYUFBYTtRQUNkLEtBQUMsT0FBTyxPQUFPO1FBRWYsS0FBQyxVQUFVO1FBRVgsS0FBQyxTQUFTLEtBQVEsTUFBTSxNQUFNO1FBQzlCLEtBQUMsU0FBUyxRQUFRLE1BQU0sTUFBTTtRQUM5QixLQUFDLFNBQVMsUUFBUSxNQUFNLE9BQU87OztzQkFFbkM7Ozs7WUFFVSxLQUFDOzs7OztRQUlQLE1BQUssS0FBQyxRQUFRLEtBQUMsTUFBTSxRQUFRLEtBQUMsTUFBTTs0QkFFeEIsS0FBSyxLQUFDO2FBQVg7O1lBQUg7dUJBQ0csR0FBTTs7Z0JBQ0wsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLEdBQUcsR0FBRyxLQUFDLE1BQU07Ozs7Z0JBRTVCLHlCQUFLLEtBQUMsaUNBQU0sd0JBQU0saURBQUssS0FBQyxPQUFPLFNBQVMsRUFBRTtnQkFDMUMsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLEdBQUcsR0FBRztvQkFDdUIsS0FBQzs7b0JBQTdDLEtBQUMsTUFBTSwyQkFBMkIsRUFBRSxFQUFFOzs7Ozs7c0JBRWxELGtCQUFNOztRQUFEOzs7O3NCQUVRLEtBQUM7O21CQUNOLEtBQUMsVUFBVTs7OztnQkFFUixLQUFDLEtBQUs7O2dCQUNMLFFBQVEsS0FBQyxLQUFLLE1BQU0sY0FBSzs7NEJBQU0sTUFBTSxFQUFFLFFBQU0sRUFBRSxPQUFPLEVBQUUsT0FBTyxLQUFLLEVBQUU7O2dCQUN0RSxLQUFDLE9BQU8sbUJBQVU7OzJCQUFNOztnQkFDeEIsS0FBQyxPQUFPLFVBQVUsS0FBSyxNQUFNLEtBQUMsS0FBSzs7Ozt5QkFFbkMsS0FBQyxPQUFPLDBCQUFSLEtBQUMsT0FBTyxTQUFVO3lCQUNsQixLQUFDLE9BQU8sMEJBQVIsS0FBQyxPQUFPLG1CQUFVLEtBQUMsS0FBSyw0QkFBUyxLQUFLLEtBQUs7O21CQUMvQyxLQUFDLFVBQVUsTUFBTSxLQUFDLEtBQUssUUFBUTs7OztzQkFFdkMsMkJBQWM7O1FBRVYsS0FBQyxLQUFLLFNBQVM7dURBQ1Q7OztzQkFFVixzQkFBUzs7MkNBRUM7O2dCQUVDLE1BQU07O2lCQUVUO29CQUVPLEtBQUM7O29CQUNBLEtBQUMsS0FBSyxTQUFTLFFBQVEsS0FBQzs0QkFDdEIsT0FBTzs7Ozs7ZUFFckIsS0FBQzs7O1dBdkVSOzs7ZUF5RU0ifQ==
