var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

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
        var popup

        this.isVisible = true
        if (this.isPopup)
        {
            if (view.currentPopup && view.currentPopup !== this)
            {
                popup = view.currentPopup
                view.currentPopup = null
                popup.hide()
            }
            view.currentPopup = this
            post.emit('popup.show',this.name)
        }
        this.arrange()
        return {redraw:true}
    }

    view.prototype["hide"] = function ()
    {
        this.isVisible = false
        if (this.isPopup)
        {
            if (this === view.currentPopup)
            {
                view.currentPopup = null
                post.emit('popup.hide',this.name)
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
        var item, ret

        if (this.hidden() || this.collapsed())
        {
            return
        }
        if (!_k_.empty(this.mouseItems))
        {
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
                    return ret
                }
            }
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
        var height, item, o, padding, spacing, _216_30_, _217_30_, _218_30_

        padding = ((_216_30_=opt.padding) != null ? _216_30_ : 1)
        spacing = ((_217_30_=opt.spacing) != null ? _217_30_ : 1)
        height = ((_218_30_=opt.height) != null ? _218_30_ : 1)
        o = padding
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            item.layout(x,y + o,w,height)
            o += height
            o += spacing
        }
    }

    view.prototype["layout_hbox"] = function (x, y, w, h, items, opt = {})
    {
        var allitems, i, item, maxsize, padding, short, spacing, widths, xi, _230_31_, _231_31_, _232_31_

        if (_k_.empty(items))
        {
            return
        }
        allitems = items
        padding = ((_230_31_=opt.padding) != null ? _230_31_ : 1)
        spacing = ((_231_31_=opt.spacing) != null ? _231_31_ : 1)
        maxsize = ((_232_31_=opt.maxsize) != null ? _232_31_ : Infinity)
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
        var cut, i, item, over, widths, _278_53_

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
            cut = _k_.min(over,_k_.max(0,item.want - (((_278_53_=item.min) != null ? _278_53_ : 0))))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9iYXNlL3ZpZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFPOztPQUNQLFlBQVQ7O09BQ1MsWUFBWjs7O0FBQ04sUUFBRDs7cUJBQU07SUFZRixNQUFDLGlCQUFjO2FBRWYsTUFBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRVAsS0FBQyxZQUFZLE1BQU0sS0FBQztRQUNwQixLQUFDO1FBQ0QsS0FBQzs0QkFDeUI7OztZQUFMO1lBQXJCLEtBQUMsTUFBTSxLQUFLOztRQUVaLEtBQUMsWUFBYztRQUNmLEtBQUMsWUFBYztRQUNmLEtBQUMsVUFBYztRQUNmLEtBQUMsY0FBYztRQU1mLEtBQUMsU0FBWTs7OztvQkFFakIsdUJBQVUsS0FBSTs7ZUFBTyxLQUFDLE1BQU0sT0FBTyxNQUFNLE9BQU87OztvQkFFaEQsd0JBQVc7O1lBRUYsS0FBQyxXQUFVOzs7O1FBQ2hCLEtBQUMsU0FBUztlQUNWLEtBQUM7OztvQkFFTDs7ZUFBaUIsS0FBSyxLQUFLLGNBQWMsS0FBQyxLQUFLLEtBQUM7OztvQkFFaEQ7O1lBQTRCLEtBQUM7O21CQUFaLEtBQUM7Ozs7b0JBRWxCOzs7O1FBRUksS0FBQyxZQUFZO1lBRVYsS0FBQzs7Z0JBQ0csS0FBSyxnQkFBaUIsS0FBSyxpQkFBZ0I7O2dCQUMxQyxRQUFRLEtBQUs7Z0JBQ2IsS0FBSyxlQUFlO2dCQUNwQixNQUFNOztZQUNWLEtBQUssZUFBZTtZQUVwQixLQUFLLEtBQUssYUFBYSxLQUFDOztRQUU1QixLQUFDO2dCQUNELE9BQU87OztvQkFFWDs7UUFFSSxLQUFDLFlBQVk7WUFFVixLQUFDOztnQkFDRyxTQUFLLEtBQUs7O2dCQUNULEtBQUssZUFBZTtnQkFFcEIsS0FBSyxLQUFLLGFBQWEsS0FBQzs7O2dCQUVoQyxPQUFPOzs7b0JBRVg7OztvQkFDQTs7Z0JBQWdCLEtBQUM7Oztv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
