var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var slider

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import view from "./view.js"


slider = (function ()
{
    _k_.extend(slider, view)
    slider["MIN_TRACK"] = 4
    function slider (screen, name, opt = {})
    {
        this.screen = screen
        this.name = name
        this.opt = opt
    
        var key, _20_30_, _21_30_, _22_30_, _23_49_

        this["draw"] = this["draw"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["setFromEvent"] = this["setFromEvent"].bind(this)
        this["trackCols"] = this["trackCols"].bind(this)
        this["text"] = this["text"].bind(this)
        this["change"] = this["change"].bind(this)
        this["snap"] = this["snap"].bind(this)
        this["current"] = this["current"].bind(this)
        this["set"] = this["set"].bind(this)
        this["del"] = this["del"].bind(this)
        slider.__super__.constructor.call(this,this.screen,this.name)
        this.min = ((_20_30_=this.opt.min) != null ? _20_30_ : 0)
        this.max = ((_21_30_=this.opt.max) != null ? _21_30_ : 1)
        this.step = ((_22_30_=this.opt.step) != null ? _22_30_ : 0.05)
        this.digits = (((_23_49_=String(this.step).split('.')[1]) != null ? _23_49_ : '')).length
        this.value = this.min
        this.pointerType = 'pointer'
        var list = ['bg','fill','track','knob','value']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            key = list[_a_]
            this.setColor(key,theme.slider[key])
            this.setColor(`focus_${key}`,theme.slider.focus[key])
        }
        this.setFocusable()
    }

    slider.prototype["del"] = function ()
    {
        this.setFocusable(false)
        return this.unregister()
    }

    slider.prototype["set"] = function (value)
    {
        return this.value = _k_.clamp(this.min,this.max,((typeof(value) === 'number' ? value : this.min)))
    }

    slider.prototype["current"] = function ()
    {
        return this.value
    }

    slider.prototype["snap"] = function (value)
    {
        var steps

        steps = Math.round((value - this.min) / this.step)
        return _k_.clamp(this.min,this.max,parseFloat((this.min + steps * this.step).toFixed(this.digits)))
    }

    slider.prototype["change"] = function (value)
    {
        value = this.snap(value)
        if (value === this.value)
        {
            return true
        }
        this.value = value
        this.emit('valueChange',this.value,this.name)
        return this.redraw()
    }

    slider.prototype["text"] = function ()
    {
        return this.value.toFixed(this.digits)
    }

    slider.prototype["trackCols"] = function ()
    {
        var cols

        cols = this.cells.cols - 3 - _k_.max(this.max.toFixed(this.digits).length,this.min.toFixed(this.digits).length)
        return (cols >= slider.MIN_TRACK ? cols : 0)
    }

    slider.prototype["setFromEvent"] = function (event)
    {
        var col, cols

        cols = this.trackCols()
        if (!cols)
        {
            return
        }
        col = _k_.clamp(0,cols - 1,this.eventCell(event)[0] - 1)
        return this.change(this.min + (col / (cols - 1)) * (this.max - this.min))
    }

    slider.prototype["onMouse"] = function (event)
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        slider.__super__.onMouse.call(this,event)
        switch (event.type)
        {
            case 'press':
                if (this.hover && event.button === 'left')
                {
                    this.grabFocus()
                    this.doDrag = true
                    this.setFromEvent(event)
                    post.emit('pointer','grabbing')
                    return {redraw:true}
                }
                break
            case 'drag':
                if (this.doDrag)
                {
                    this.setFromEvent(event)
                    return {redraw:true}
                }
                break
            case 'release':
                if (this.doDrag)
                {
                    delete this.doDrag
                    post.emit('pointer',((this.hover ? this.pointerType : 'default')))
                    return {redraw:true}
                }
                break
        }

        return this.hover
    }

    slider.prototype["onWheel"] = function (event)
    {
        var dir

        if (this.hidden() || this.collapsed())
        {
            return
        }
        if (!this.cells.isInsideEvent(event))
        {
            return
        }
        dir = ((function ()
        {
            switch (event.dir)
            {
                case 'up':
                case 'right':
                    return 1

                case 'down':
                case 'left':
                    return -1

            }

        }).bind(this))()
        if (_k_.empty(dir))
        {
            return
        }
        this.change(this.value + dir * this.step * ((event.shift ? 10 : 1)))
        return {redraw:true}
    }

    slider.prototype["onKey"] = function (key, event)
    {
        if (!this.hasFocus())
        {
            return false
        }
        if (this.hidden() || this.collapsed())
        {
            return false
        }
        switch (event.combo)
        {
            case 'left':
                return this.change(this.value - this.step)

            case 'right':
                return this.change(this.value + this.step)

            case 'shift+left':
                return this.change(this.value - 10 * this.step)

            case 'shift+right':
                return this.change(this.value + 10 * this.step)

            case 'cmd+left':
            case 'ctrl+left':
                return this.change(this.min)

            case 'cmd+right':
            case 'ctrl+right':
                return this.change(this.max)

        }

        return false
    }

    slider.prototype["draw"] = function ()
    {
        var bg, ch, clr, cols, empty, focus, i, knob, text, w, x

        if (this.hidden() || this.collapsed())
        {
            return
        }
        w = this.cells.cols
        if (w < 3)
        {
            return
        }
        focus = this.focused || this.doDrag
        clr = (function (key)
        {
            return (focus ? this.color[`focus_${key}`] : this.color[key])
        }).bind(this)
        bg = clr('bg')
        empty = this.cells.get_bg(0,0)
        this.cells.fill_rect(1,0,w - 2,0,' ',null,bg)
        this.cells.set(0,0,'\ue0b6',bg,empty)
        this.cells.set(w - 1,0,'\ue0b4',bg,empty)
        cols = this.trackCols()
        if (cols)
        {
            knob = Math.round((this.value - this.min) / (this.max - this.min) * (cols - 1))
            for (x = 0; x < cols; x++)
            {
                if (x === knob)
                {
                    this.cells.set(x + 1,0,'●',clr('knob'),bg)
                }
                else
                {
                    this.cells.set(x + 1,0,'━',((x < knob ? clr('fill') : clr('track'))),bg)
                }
            }
        }
        text = this.text()
        var list = _k_.list(text)
        for (i = 0; i < list.length; i++)
        {
            ch = list[i]
            x = w - 1 - text.length + i
            if (x > 0)
            {
                this.cells.set(x,0,ch,clr('value'),bg)
            }
        }
    }

    return slider
})()

export default slider;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2xpZGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2Uvc2xpZGVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDs7T0FDUyxXQUFBOzs7QUFFbEIsVUFBRDs7dUJBQVE7SUFTSixRQUFDLGNBQVc7YUFFWixRQUFJLFFBQVEsTUFBTTs7UUFBZjtRQUFRO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7K0NBRVAsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDLGdCQUFXLEtBQUMsSUFBSSx5QkFBTztRQUN4QixLQUFDLGdCQUFXLEtBQUMsSUFBSSx5QkFBTztRQUN4QixLQUFDLGlCQUFXLEtBQUMsSUFBSSwwQkFBTztRQUN4QixLQUFDLG9CQUFZLE9BQU8sS0FBQyxNQUFNLE1BQU0sS0FBSyx3QkFBSyxLQUFJO1FBQy9DLEtBQUMsUUFBVyxLQUFDO1FBRWIsS0FBQyxjQUFjO29CQUVILEtBQUssT0FBTyxRQUFRLE9BQU87OztZQUFuQztZQUNBLEtBQUMsU0FBUyxJQUFhLE1BQU0sT0FBTztZQUNwQyxLQUFDLGtCQUFrQixNQUFNLE1BQU0sT0FBTyxNQUFNOztRQUVoRCxLQUFDOzs7c0JBRUw7O1FBRUksS0FBQyxhQUFhO2VBQ2QsS0FBQzs7O3NCQUVMLGtCQUFLOztlQUFTLEtBQUMsa0JBQWMsS0FBQyxJQUFJLEtBQUMsYUFBSyxXQUFTLFdBQVcsUUFBUSxLQUFDOzs7c0JBRXJFOztlQUFZLEtBQUM7OztzQkFFYixtQkFBTTs7OztRQUVGLFFBQVEsS0FBSyxPQUFPLFFBQU0sS0FBQyxPQUFLLEtBQUM7eUJBQzNCLEtBQUMsSUFBSSxLQUFDLElBQUksWUFBWSxLQUFDLE1BQU0sUUFBTSxLQUFDLE1BQU0sUUFBUSxLQUFDOzs7c0JBRTdELHFCQUFROztRQUVKLFFBQVEsS0FBQyxLQUFLO1lBQ0osVUFBUyxLQUFDOzttQkFBbEI7O1FBQ0YsS0FBQyxRQUFRO1FBQ1QsS0FBQyxLQUFLLGNBQWMsS0FBQyxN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
