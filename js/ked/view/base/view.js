var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var view

import kxk from "../../../kxk.js"
let events = kxk.events
let post = kxk.post

import color from "../../theme/color.js"

import cells from "../screen/cells.js"


view = (function ()
{
    _k_.extend(view, events)
    view["currentPopup"] = null
    view["registry"] = {}
    view["available"] = function (name)
    {
        var v

        v = view.registry[name]
        return (v != null) && v.visible() && !v.collapsed()
    }

    view["hidePopups"] = function ()
    {
        var popup

        while (popup = view.currentPopup)
        {
            popup.hide()
            if (view.currentPopup === popup)
            {
                view.currentPopup = null
            }
        }
    }

    function view (screen, name, features)
    {
        this.screen = screen
        this.name = name
    
        var f

        this["draw"] = this["draw"].bind(this)
        this["erase"] = this["erase"].bind(this)
        this["relayout"] = this["relayout"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["redraw"] = this["redraw"].bind(this)
        this["returnFocus"] = this["returnFocus"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["focusPrev"] = this["focusPrev"].bind(this)
        this["focusNext"] = this["focusNext"].bind(this)
        this["focusDelta"] = this["focusDelta"].bind(this)
        this["hasFocus"] = this["hasFocus"].bind(this)
        this["onFocus"] = this["onFocus"].bind(this)
        this["handleHover"] = this["handleHover"].bind(this)
        this["onMouseEnter"] = this["onMouseEnter"].bind(this)
        this["onMouseLeave"] = this["onMouseLeave"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["eventPos"] = this["eventPos"].bind(this)
        this["onViewActive"] = this["onViewActive"].bind(this)
        this["setActive"] = this["setActive"].bind(this)
        this["setColor"] = this["setColor"].bind(this)
        this["unregister"] = this["unregister"].bind(this)
        view.registry[this.name] = this
        this.cells = new cells(this.screen)
        this.color = {}
        this.feats = {}
        var list = _k_.list(features)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            f = list[_a_]
            this.feats[f] = true
        }
        this.isVisible = true
        this.focusable = false
        this.focused = false
        this.focusUpDown = true
        this.active = false
        return view.__super__.constructor.apply(this, arguments)
    }

    view.prototype["unregister"] = function ()
    {
        if (view.registry[this.name] === this)
        {
            return delete view.registry[this.name]
        }
    }

    view.prototype["setColor"] = function (key, clr)
    {
        return this.color[key] = color.values(clr)
    }

    view.prototype["setActive"] = function (active)
    {
        if (this.active === active)
        {
            return
        }
        this.active = active
        return this.onViewActive()
    }

    view.prototype["onViewActive"] = function ()
    {
        return post.emit('view.active',this.name,this.active)
    }

    view.prototype["showIfActive"] = function ()
    {
        if (this.active)
        {
            return this.show()
        }
    }

    view.prototype["show"] = function ()
    {
        this.isVisible = true
        if (this.isPopup)
        {
            if (view.currentPopup && view.currentPopup !== this)
            {
                if ((typeof view.currentPopup.keepsOpen === "function" ? view.currentPopup.keepsOpen(this) : undefined))
                {
                    this.underPopup = view.currentPopup
                    view.currentPopup = null
                }
                else
                {
                    view.hidePopups()
                }
            }
            view.currentPopup = this
            post.emit('popup.show',this.name)
        }
        this.arrange()
        return {redraw:true}
    }

    view.prototype["hide"] = function ()
    {
        var _90_48_

        this.isVisible = false
        if (this.isPopup)
        {
            if (this === view.currentPopup)
            {
                view.currentPopup = ((_90_48_=this.underPopup) != null ? _90_48_ : null)
                this.underPopup = null
                if (!view.currentPopup)
                {
                    post.emit('popup.hide',this.name)
                }
            }
        }
        return {redraw:true}
    }

    view.prototype["arrange"] = function ()
    {}

    view.prototype["hidden"] = function ()
    {
        return !this.visible()
    }

    view.prototype["visible"] = function ()
    {
        return this.isVisible
    }

    view.prototype["toggle"] = function ()
    {
        if (this.hidden())
        {
            return this.show()
        }
        else
        {
            return this.hide()
        }
    }

    view.prototype["collapsed"] = function ()
    {
        return this.cells.rows <= 0 || this.cells.cols <= 0
    }

    view.prototype["eventCell"] = function (event)
    {
        return this.cells.cellForEvent(event)
    }

    view.prototype["eventPos"] = function (event)
    {
        return this.eventCell(event)
    }

    view.prototype["onMouse"] = function (event)
    {
        var handled, item, ret

        if (this.hidden() || this.collapsed())
        {
            return
        }
        if (!_k_.empty(this.mouseItems))
        {
            handled = event.handled
            var list = _k_.list(this.mouseItems)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                item = list[_a_]
                if (_k_.empty(item))
                {
                    continue
                }
                ret = item.onMouse(event)
                if ((ret != null ? ret.redraw : undefined))
                {
                    event.handled = handled
                    return ret
                }
                if (ret)
                {
                    event.handled = true
                }
            }
            event.handled = handled
        }
        return this.handleHover(event)
    }

    view.prototype["onWheel"] = function (event)
    {
        var item

        if (this.hidden() || this.collapsed())
        {
            return
        }
        if (!this.cells.isInsideEvent(event))
        {
            return
        }
        var list = _k_.list(this.wheelItems)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            if (item.hasFocus())
            {
                return item.onWheel(event)
            }
        }
    }

    view.prototype["onMouseLeave"] = function (event)
    {
        return this.redraw()
    }

    view.prototype["onMouseEnter"] = function (event)
    {
        if (this.focusable)
        {
            this.grabFocus()
        }
        if (this.pointerType)
        {
            post.emit('pointer',this.pointerType)
            return this.redraw()
        }
    }

    view.prototype["handleHover"] = function (event)
    {
        var inside

        inside = !event.handled && this.cells.isInsideEvent(event)
        if (this.hover && !inside)
        {
            this.hover = false
            this.onMouseLeave(event)
        }
        else if (inside && !this.hover)
        {
            this.hover = true
            this.onMouseEnter(event)
        }
        return this.hover
    }

    view.prototype["setFocusable"] = function (f = true)
    {
        if (f && !this.focusable)
        {
            this.focusable = true
            return post.on('focus',this.onFocus)
        }
        else if (this.focusable && !f)
        {
            this.focusable = false
            return post.removeListener('focus',this.onFocus)
        }
    }

    view.prototype["onFocus"] = function (name)
    {
        this.focused = (this.name === name)
        return this.focused
    }

    view.prototype["hasFocus"] = function ()
    {
        var item

        var list = _k_.list(this.focusRing)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            if (item.hasFocus())
            {
                return true
            }
        }
        return this.focused
    }

    view.prototype["focusDelta"] = function (delta)
    {
        var index, item, num

        var list = _k_.list(this.focusRing)
        for (index = 0; index < list.length; index++)
        {
            item = list[index]
            if (item.hasFocus())
            {
                num = this.focusRing.length
                if ((0 <= index + delta && index + delta < num))
                {
                    if (this.focusRing[index + delta].focusable)
                    {
                        this.focusRing[index + delta].grabFocus()
                        return true
                    }
                }
                return false
            }
        }
        return false
    }

    view.prototype["focusNext"] = function ()
    {
        return this.focusDelta(1)
    }

    view.prototype["focusPrev"] = function ()
    {
        return this.focusDelta(-1)
    }

    view.prototype["grabFocus"] = function ()
    {
        if (this.hidden())
        {
            return false
        }
        if (!_k_.empty(this.focusRing))
        {
            return this.focusRing[0].grabFocus()
        }
        post.emit('focus',this.name)
        return this.redraw()
    }

    view.prototype["returnFocus"] = function ()
    {
        return post.emit('focus.return',this.name)
    }

    view.prototype["redraw"] = function ()
    {
        post.emit('redraw')
        return true
    }

    view.prototype["onKey"] = function (key, event)
    {
        var item

        if (this.hidden())
        {
            return false
        }
        if (!_k_.empty(this.focusRing))
        {
            switch (event.combo)
            {
                case 'tab':
                    return this.focusNext()

                case 'shift+tab':
                    return this.focusPrev()

            }

            if (this.focusUpDown)
            {
                switch (event.combo)
                {
                    case 'down':
                        return this.focusNext()

                    case 'up':
                        return this.focusPrev()

                }

            }
            var list = _k_.list(this.focusRing)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                item = list[_a_]
                if (item.hasFocus())
                {
                    return item.onKey(key,event)
                }
            }
        }
        return false
    }

    view.prototype["layout"] = function (x, y, w, h)
    {
        return this.cells.layout(x,y,w,h)
    }

    view.prototype["relayout"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.layout(this.cells.x,this.cells.y,this.cells.cols,this.cells.rows)
        return post.emit('redraw')
    }

    view.prototype["layout_vbox"] = function (x, y, w, h, items, opt = {})
    {
        var height, item, o, padding, spacing, _242_30_, _243_30_, _244_30_

        padding = ((_242_30_=opt.padding) != null ? _242_30_ : 1)
        spacing = ((_243_30_=opt.spacing) != null ? _243_30_ : 1)
        height = ((_244_30_=opt.height) != null ? _244_30_ : 1)
        o = padding
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            this.layout_clipped(item,x,y + o,w,height)
            o += height
            o += spacing
        }
    }

    view.prototype["layout_clipped"] = function (item, x, y, w, h)
    {
        return item.layout(x,y,w,_k_.clamp(0,h,this.cells.y + this.cells.rows - y))
    }

    view.prototype["layout_hbox"] = function (x, y, w, h, items, opt = {})
    {
        var allitems, i, item, maxsize, padding, short, spacing, used, widths, xi, _260_31_, _261_31_, _262_31_

        if (_k_.empty(items))
        {
            return
        }
        allitems = items
        padding = ((_260_31_=opt.padding) != null ? _260_31_ : 1)
        spacing = ((_261_31_=opt.spacing) != null ? _261_31_ : 1)
        maxsize = ((_262_31_=opt.maxsize) != null ? _262_31_ : Infinity)
        widths = this.hbox_widths(items,w,padding,spacing,maxsize)
        short = false
        var list = _k_.list(items)
        for (i = 0; i < list.length; i++)
        {
            item = list[i]
            if ((item.opt != null ? item.opt.minWidth : undefined) && !(item.opt != null ? item.opt.width : undefined) && widths[i] < item.opt.minWidth)
            {
                short = true
            }
        }
        if (short)
        {
            items = items.filter(function (item)
            {
                return (item.opt != null ? item.opt.minWidth : undefined)
            })
            widths = this.hbox_widths(items,w,padding,spacing,maxsize)
        }
        xi = padding
        if (opt.align === 'right')
        {
            used = widths.reduce((function (a, b)
            {
                return a + b
            }),0) + spacing * (items.length - 1)
            xi += _k_.max(0,w - 2 * padding - used)
        }
        var list1 = _k_.list(allitems)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            item = list1[_b_]
            i = items.indexOf(item)
            if (i < 0)
            {
                item.layout(x,y,0,0)
            }
            else
            {
                item.layout(x + xi,y,widths[i],1)
                xi += widths[i] + spacing
            }
        }
    }

    view.prototype["hbox_widths"] = function (items, w, padding, spacing, maxsize)
    {
        var as, base, fi, fixed, flex, item, rest

        fixed = 0
        flex = 0
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            ;(item.opt != null ? item.opt.width : undefined) ? fixed += item.opt.width : flex += 1
        }
        as = _k_.max(0,w - 2 * padding - (items.length - 1) * spacing - fixed)
        base = flex ? parseInt(as / flex) : 0
        rest = as - base * flex
        fi = 0
        return items.map(function (item)
        {
            var wi

            if ((item.opt != null ? item.opt.width : undefined))
            {
                return item.opt.width
            }
            wi = base
            if (fi < rest)
            {
                wi += 1
            }
            fi += 1
            return _k_.min(wi,maxsize)
        })
    }

    view.prototype["hbox_shrink"] = function (items, w)
    {
        var cut, i, item, over, widths, _312_53_

        widths = items.map(function (item)
        {
            return item.want
        })
        over = widths.reduce((function (a, b)
        {
            return a + b
        }),0) - w
        var list = _k_.list(items)
        for (i = 0; i < list.length; i++)
        {
            item = list[i]
            if (over <= 0)
            {
                break
            }
            cut = _k_.min(over,_k_.max(0,item.want - (((_312_53_=item.min) != null ? _312_53_ : 0))))
            widths[i] -= cut
            over -= cut
        }
        return widths
    }

    view.prototype["erase"] = function ()
    {
        return this.cells.erase_scaled(0,0,-1,-1)
    }

    view.prototype["draw"] = function ()
    {}

    return view
})()

export default view;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9iYXNlL3ZpZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFPOztPQUNQLFlBQVQ7O09BQ1MsWUFBWjs7O0FBQ04sUUFBRDs7cUJBQU07SUFZRixNQUFDLGlCQUFjO0lBQ2YsTUFBQztJQUVELE1BQUMsd0JBQVc7Ozs7UUFFUixJQUFJLEtBQUssU0FBUztnQkFDbEIsY0FBTyxFQUFFLGNBQWtCLEVBQUU7OztJQUlqQyxNQUFDOzs7O2VBRVMsUUFBUSxLQUFLOztZQUNmLE1BQU07Z0JBQ3NCLEtBQUssaUJBQWdCOztnQkFBakQsS0FBSyxlQUFlOzs7OzthQUU1QixNQUFJLFFBQVEsTUFBSzs7UUFBZDtRQUFROzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVQLEtBQUssU0FBUyxLQUFDLFFBQVE7UUFDdkIsS0FBQyxZQUFZLE1BQU0sS0FBQztRQUNwQixLQUFDO1FBQ0QsS0FBQzs0QkFDeUI7OztZQUFMO1lBQXJCLEtBQUMsTUFBTSxLQUFLOztRQUVaLEtBQUMsWUFBYztRQUNmLEtBQUMsWUFBYztRQUNmLEtBQUMsVUFBYztRQUNmLEtBQUMsY0FBYztRQU1mLEtBQUMsU0FBWTs7OztvQkFFakI7O1lBQThDLEtBQUssU0FBUyxLQUFDLFVBQVM7OzBCQUFoRCxLQUFLLFNBQVMsS0FBQzs7OztvQkFFckMsdUJBQVUsS0FBSTs7ZUFBTyxLQUFDLE1BQU0sT0FBTyxNQUFNLE9BQU87OztvQkFFaEQsd0JBQVc7O1lBRUQsS0FBQyxXQUFVOzs7O1FBQ2pCLEtBQUMsU0FBUztlQUNWLEtBQUM7OztvQkFFTDs7ZUFBaUIsS0FBSyxLQUFLLGNBQWMsS0FBQyxLQUFLLEtBQUM7OztvQkFFaEQ7O1lBQTRCLEtBQUM7O21CQUFaLEtBQUM7Ozs7b0JBRWxCOztRQUVJLEtBQUMsWUFBWTtZQUVWLEtBQUM7O2dCQUNHLEtBQUssZ0JBQWlCLEtBQUssaUJBQWdCOzs0QkFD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
