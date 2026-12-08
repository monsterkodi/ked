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
        this["linkAtPos"] = this["linkAtPos"].bind(this)
        this["setLink"] = this["setLink"].bind(this)
        this["dropLink"] = this["dropLink"].bind(this)
        this["updateLinkAtPos"] = this["updateLinkAtPos"].bind(this)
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
        if (!this.hover)
        {
            this.updateLinkAtPos()
        }
        else if (event.type === 'move')
        {
            this.updateLinkAtPos(this.eventPos(event))
        }
        return this.hover
    }

    view.prototype["updateLinkAtPos"] = function (pos)
    {
        var link

        link = this.linkAtPos(pos)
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

    view.prototype["linkAtPos"] = function (pos)
    {}

    view.prototype["linkDecor"] = function (link)
    {
        this.linkDecorated = link
        return this.redraw()
    }

    view.prototype["linkPointer"] = function (link)
    {
        var _160_78_

        return post.emit('pointer',((link ? 'pointer' : ((_160_78_=this.pointerType) != null ? _160_78_ : 'default'))))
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
        var height, item, o, padding, spacing, _250_30_, _251_30_, _252_30_

        padding = ((_250_30_=opt.padding) != null ? _250_30_ : 1)
        spacing = ((_251_30_=opt.spacing) != null ? _251_30_ : 1)
        height = ((_252_30_=opt.height) != null ? _252_30_ : 1)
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
        var allitems, i, item, maxsize, padding, short, spacing, widths, xi, _264_31_, _265_31_, _266_31_

        if (_k_.empty(items))
        {
            return
        }
        allitems = items
        padding = ((_264_31_=opt.padding) != null ? _264_31_ : 1)
        spacing = ((_265_31_=opt.spacing) != null ? _265_31_ : 1)
        maxsize = ((_266_31_=opt.maxsize) != null ? _266_31_ : Infinity)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9iYXNlL3ZpZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFPOztPQUNQLFlBQVQ7O09BQ1MsWUFBWjs7O0FBQ04sUUFBRDs7cUJBQU07SUFZRixNQUFDLGlCQUFjO2FBRWYsTUFBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVQLEtBQUMsWUFBWSxNQUFNLEtBQUM7UUFDcEIsS0FBQztRQUNELEtBQUM7NEJBQ3lCOzs7WUFBTDtZQUFyQixLQUFDLE1BQU0sS0FBSzs7UUFFWixLQUFDLFlBQWM7UUFDZixLQUFDLFlBQWM7UUFDZixLQUFDLFVBQWM7UUFDZixLQUFDLGNBQWM7UUFNZixLQUFDLFNBQVk7Ozs7b0JBRWpCLHVCQUFVLEtBQUk7O2VBQU8sS0FBQyxNQUFNLE9BQU8sTUFBTSxPQUFPOzs7b0JBRWhELHdCQUFXOztZQUVGLEtBQUMsV0FBVTs7OztRQUNoQixLQUFDLFNBQVM7ZUFDVixLQUFDOzs7b0JBRUw7O2VBQWlCLEtBQUssS0FBSyxjQUFjLEtBQUMsS0FBSyxLQUFDOzs7b0JBRWhEOztZQUE0QixLQUFDOzttQkFBWixLQUFDOzs7O29CQUVsQjs7OztRQUVJLEtBQUMsWUFBWTtZQUVWLEtBQUM7O2dCQUNHLEtBQUssZ0JBQWlCLEtBQUssaUJBQWdCOztnQkFDMUMsUUFBUSxLQUFLO2dCQUNiLEtBQUssZUFBZTtnQkFDcEIsTUFBTTs7WUFDVixLQUFLLGVBQWU7WUFFcEIsS0FBSyxLQUFLLGFBQWEsS0FBQzs7UUFFNUIsS0FBQztnQkFDRCxPQUFPOzs7b0JBRVg7O1FBRUksS0FBQyxZQUFZO1lBRVYsS0FBQzs7Z0JBQ0csU0FBSyxLQUFLOztnQkFDVCxLQUFLLGVBQWU7Z0JBRXBCLEtBQUssS0FBSyxhQUFhLEtBQUM7OztnQkFFaEMsT0FBTzs7O29CQUVYOzs7b0JBQ0E7O2dCQUFnQixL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
