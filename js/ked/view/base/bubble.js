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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnViYmxlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvYnViYmxlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQU07SUFBTTs7T0FDTixZQUFUOztPQUNTLGFBQVI7O09BQ1EsV0FBWjs7O0FBQ04sVUFBRDs7dUJBQVE7YUFVSixRQUFJLFFBQVE7O1FBQVQ7UUFBUTs7OzsrQ0FFRCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUMsY0FBYztRQUNmLEtBQUMsYUFBYTtRQUNkLEtBQUMsT0FBTyxPQUFPO1FBRWYsS0FBQyxVQUFVO1FBRVgsS0FBQyxTQUFTLEtBQVEsTUFBTSxNQUFNO1FBQzlCLEtBQUMsU0FBUyxRQUFRLE1BQU0sTUFBTTtRQUM5QixLQUFDLFNBQVMsUUFBUSxNQUFNLE9BQU87OztzQkFFbkM7Ozs7WUFFUyxLQUFDOzs7OztRQUlOLE1BQUssS0FBQyxRQUFRLEtBQUMsTUFBTSxRQUFRLEtBQUMsTUFBTTs0QkFFeEIsS0FBQzthQUFOOztZQUFIO3VCQUNHLEdBQU07O2dCQUNMLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxHQUFHLEdBQUcsS0FBQyxNQUFNOzs7O2dCQUU1Qix5QkFBSyxLQUFDLGlDQUFNLHdCQUFNLGlEQUFLLEtBQUMsT0FBTyxTQUFTLEVBQUU7Z0JBQzFDLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxHQUFHLEdBQUc7b0JBQ3VCLEtBQUM7O29CQUE3QyxLQUFDLE1BQU0sMkJBQTJCLEVBQUUsRUFBRTs7Ozs7O3NCQUVsRCxrQkFBTTs7UUFBRDs7OztzQkFFUSxLQUFDOzttQkFDTixLQUFDLFVBQVU7Ozs7Z0JBRVIsS0FBQyxLQUFLOztnQkFDTCxRQUFRLEtBQUMsS0FBSyxNQUFNLGNBQUs7OzRCQUFNLE1BQU0sRUFBRSxRQUFNLEVBQUUsT0FBTyxFQUFFLE9BQU8sS0FBSyxFQUFFOztnQkFDdEUsS0FBQyxPQUFPLG1CQUFVOzsyQkFBTTs7Z0JBQ3hCLEtBQUMsT0FBTyxVQUFVLEtBQUssTUFBTSxLQUFDLEtBQUs7Ozs7eUJBRW5DLEtBQUMsT0FBTywwQkFBUixLQUFDLE9BQU8sU0FBVTt5QkFDbEIsS0FBQyxPQUFPLDBCQUFSLEtBQUMsT0FBTyxtQkFBVSxLQUFDLEtBQUssNEJBQVMsS0FBSyxLQUFLOzttQkFDL0MsS0FBQyxVQUFVLE1BQU0sS0FBQyxLQUFLLFFBQVE7Ozs7c0JBRXZDLDJCQUFjOztRQUVWLEtBQUMsS0FBSyxTQUFTO3VEQUNUOzs7c0JBRVYsc0JBQVM7OzJDQUVDOztnQkFFQyxNQUFNOztpQkFFVDtvQkFFTyxLQUFDOztvQkFDQSxLQUFDLEtBQUssU0FBUyxRQUFRLEtBQUM7NEJBQ3RCLE9BQU87Ozs7O2VBRXJCLEtBQUM7OztXQXZFUjs7O2VBeUVNIn0=
