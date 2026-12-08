var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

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
        this["linkHint"] = this["linkHint"].bind(this)
        this["linkPointer"] = this["linkPointer"].bind(this)
        this["linkDecor"] = this["linkDecor"].bind(this)
        this["linkForEvent"] = this["linkForEvent"].bind(this)
        this["setLink"] = this["setLink"].bind(this)
        this["dropLink"] = this["dropLink"].bind(this)
        this["updateLink"] = this["updateLink"].bind(this)
        this["handleHover"] = this["handleHover"].bind(this)
        this["onMouseEnter"] = this["onMouseEnter"].bind(this)
        this["onMouseLeave"] = this["onMouseLeave"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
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

    view.prototype["eventPos"] = function (event)
    {
        return this.cells.posForEvent(event)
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
        this.updateLink(event)
        return this.hover
    }

    view.prototype["updateLink"] = function (event)
    {
        var link

        if (this.hover && event.type !== 'move')
        {
            return
        }
        link = (this.hover ? this.linkForEvent(event) : null)
        link = (link != null ? link : null)
        if (link === this.hoverLink || ((link != null) && (this.hoverLink != null) && _k_.eql(link, this.hoverLink)))
        {
            return
        }
        return this.setLink(link)
    }

    view.prototype["dropLink"] = function ()
    {
        if ((this.hoverLink != null))
        {
            return this.setLink(null)
        }
    }

    view.prototype["setLink"] = function (link)
    {
        this.hoverLink = link
        this.linkDecor(link)
        this.linkPointer(link)
        return this.linkHint(link)
    }

    view.prototype["linkForEvent"] = function (event)
    {
        return null
    }

    view.prototype["linkDecor"] = function (link)
    {
        this.linkDecorated = link
        return this.redraw()
    }

    view.prototype["linkPointer"] = function (link)
    {
        var _158_78_

        return post.emit('pointer',((link ? 'pointer' : ((_158_78_=this.pointerType) != null ? _158_78_ : 'default'))))
    }

    view.prototype["linkHint"] = function (link)
    {
        if (this.linkHintText)
        {
            post.emit('message.clear',this.linkHintText)
        }
        this.linkHintText = (link != null ? link.target : undefined)
        if (link)
        {
            return post.emit('message',{info:link.target,symbol:'➜',timeout:0})
        }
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
        var height, item, o, padding, spacing, _248_30_, _249_30_, _250_30_

        padding = ((_248_30_=opt.padding) != null ? _248_30_ : 1)
        spacing = ((_249_30_=opt.spacing) != null ? _249_30_ : 1)
        height = ((_250_30_=opt.height) != null ? _250_30_ : 1)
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
        var allitems, i, item, maxsize, padding, short, spacing, widths, xi, _262_31_, _263_31_, _264_31_

        if (_k_.empty(items))
        {
            return
        }
        allitems = items
        padding = ((_262_31_=opt.padding) != null ? _262_31_ : 1)
        spacing = ((_263_31_=opt.spacing) != null ? _263_31_ : 1)
        maxsize = ((_264_31_=opt.maxsize) != null ? _264_31_ : Infinity)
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
        var cut, i, item, over, widths, _310_53_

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
            cut = _k_.min(over,_k_.max(0,item.want - (((_310_53_=item.min) != null ? _310_53_ : 0))))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9iYXNlL3ZpZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFPOztPQUNQLFlBQVQ7O09BQ1MsWUFBWjs7O0FBQ04sUUFBRDs7cUJBQU07SUFZRixNQUFDLGlCQUFjO2FBRWYsTUFBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRVAsS0FBQyxZQUFZLE1BQU0sS0FBQztRQUNwQixLQUFDO1FBQ0QsS0FBQzs0QkFDeUI7OztZQUFMO1lBQXJCLEtBQUMsTUFBTSxLQUFLOztRQUVaLEtBQUMsWUFBYztRQUNmLEtBQUMsWUFBYztRQUNmLEtBQUMsVUFBYztRQUNmLEtBQUMsY0FBYztRQU1mLEtBQUMsU0FBWTs7OztvQkFFakIsdUJBQVUsS0FBSTs7ZUFBTyxLQUFDLE1BQU0sT0FBTyxNQUFNLE9BQU87OztvQkFFaEQsd0JBQVc7O1lBRUYsS0FBQyxXQUFVOzs7O1FBQ2hCLEtBQUMsU0FBUztlQUNWLEtBQUM7OztvQkFFTDs7ZUFBaUIsS0FBSyxLQUFLLGNBQWMsS0FBQyxLQUFLLEtBQUM7OztvQkFFaEQ7O1lBQTRCLEtBQUM7O21CQUFaLEtBQUM7Ozs7b0JBRWxCOzs7O1FBRUksS0FBQyxZQUFZO1lBRVYsS0FBQzs7Z0JBQ0csS0FBSyxnQkFBaUIsS0FBSyxpQkFBZ0I7O2dCQUMxQyxRQUFRLEtBQUs7Z0JBQ2IsS0FBSyxlQUFlO2dCQUNwQixNQUFNOztZQUNWLEtBQUssZUFBZTtZQUVwQixLQUFLLEtBQUssYUFBYSxLQUFDOztRQUU1QixLQUFDO2dCQUNELE9BQU87OztvQkFFWDs7UUFFSSxLQUFDLFlBQVk7WUFFVixLQUFDOztnQkFDRyxTQUFLLEtBQUs7O2dCQUNULEtBQUssZUFBZTtnQkFFcEIsS0FBSyxLQUFLLGFBQWEsS0FBQzs7O2dCQUVoQyxPQUFPOzs7b0JBRVg7OztvQkFDQTs7Z0JBQWdCLEtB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
