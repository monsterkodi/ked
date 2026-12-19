var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var funcol

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let kseg = kxk.kseg
let kutil = kxk.kutil

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import belt from "../../edit/tool/belt.js"

import view from "../base/view.js"
import resizer from "../base/resizer.js"

import funtree from "./funtree.js"
import sheeditor from "./sheeditor.js"
import colorpicker from "./colorpicker.js"
import uniko from "./uniko.js"


funcol = (function ()
{
    _k_.extend(funcol, view)
    function funcol (screen, editor, features)
    {
        this.screen = screen
        this.editor = editor
    
        this["onKey"] = this["onKey"].bind(this)
        this["onFuncolShow"] = this["onFuncolShow"].bind(this)
        this["onFuncolToggle"] = this["onFuncolToggle"].bind(this)
        this["onFuncolResize"] = this["onFuncolResize"].bind(this)
        this["onResizer"] = this["onResizer"].bind(this)
        this["focusTree"] = this["focusTree"].bind(this)
        this["onContext"] = this["onContext"].bind(this)
        this["colorpickerVisible"] = this["colorpickerVisible"].bind(this)
        this["showUniko"] = this["showUniko"].bind(this)
        this["showColorpicker"] = this["showColorpicker"].bind(this)
        this["onSessionMerge"] = this["onSessionMerge"].bind(this)
        this["restoreAfterImage"] = this["restoreAfterImage"].bind(this)
        this["collapseForImage"] = this["collapseForImage"].bind(this)
        this["onFileLoaded"] = this["onFileLoaded"].bind(this)
        funcol.__super__.constructor.call(this,this.screen,'funcol',features)
        this.isVisible = false
        this.colorReplace = null
        this.colorDecorate = null
        this.pointerType = 'pointer'
        this.resizer = new resizer(this.screen,`${this.name}_resizer`,'vertical')
        this.funtree = new funtree(this.editor,`${this.name}_funtree`,['scrllr'])
        this.sheeditor = new sheeditor(this.screen,this.editor,`${this.name}_sheeditor`,this)
        this.colorpicker = new colorpicker(this.screen,this.editor,`${this.name}_colorpicker`)
        this.uniko = new uniko(this.screen,this.editor,`${this.name}_uniko`)
        this.mouseItems = [this.resizer,this.uniko,this.colorpicker,this.funtree,this.sheeditor]
        this.wheelItems = [this.uniko,this.colorpicker,this.funtree,this.sheeditor]
        this.resizer.on('resize',this.onResizer)
        this.funtree.setColor('bg',theme.funtree.bg)
        this.funtree.setColor('empty',this.funtree.color.bg)
        this.funtree.setColor('cursor_main',this.funtree.color.bg)
        this.funtree.setColor('cursor_empty',this.funtree.color.bg)
        this.funtree.scroll.setColor('bg',this.funtree.color.bg)
        this.resizer.setColor('bg',this.funtree.color.bg)
        post.on('session.merge',this.onSessionMerge)
        post.on('funcol.resize',this.onFuncolResize)
        post.on('funcol.toggle',this.onFuncolToggle)
        post.on('funcol.show',this.onFuncolShow)
        post.on('funcol.focus',this.focusTree)
        post.on('colorpicker.show',this.showColorpicker)
        post.on('uniko.show',this.showUniko)
        post.on('file.loaded',this.onFileLoaded)
    }

    funcol.prototype["onFileLoaded"] = function (path)
    {
        if (this.editor.state.readOnly)
        {
            this.collapseForImage()
        }
        else
        {
            this.restoreAfterImage()
        }
        if ((this.editor.state.rectree != null))
        {
            this.sheeditor.show()
            return this.funtree.hide()
        }
        else
        {
            this.sheeditor.hide()
            this.funtree.show()
            return this.colorpicker.hide()
        }
    }

    funcol.prototype["collapseForImage"] = function ()
    {
        if (this.imageCollapsed || !this.active || this.hidden())
        {
            return
        }
        this.imageCollapsed = true
        this.hide()
        return this.setActive(false)
    }

    funcol.prototype["restoreAfterImage"] = function ()
    {
        if (!this.imageCollapsed)
        {
            return
        }
        delete this.imageCollapsed
        this.setActive(true)
        if (this.cells.cols < 16)
        {
            this.cells.cols = _k_.max(16,parseInt(this.cells.screen.cols / 6))
        }
        return this.show()
    }

    funcol.prototype["onSessionMerge"] = function (recent)
    {
        if (_k_.empty(recent.funcol))
        {
            return
        }
        if (recent.funcol.active)
        {
            this.setActive(true)
            this.show()
        }
        return ked.session.set('funcol',recent.funcol)
    }

    funcol.prototype["showColorpicker"] = function (hexl, opt = {focus:true})
    {
        this.setActive(true)
        if (this.cells.cols < 16)
        {
            this.cells.cols = _k_.max(16,parseInt(this.cells.screen.cols / 6))
        }
        if (this.hidden())
        {
            this.show()
        }
        this.colorpicker.show(hexl,opt)
        ked.session.set('funcol▸active',this.active)
        return this.redraw()
    }

    funcol.prototype["showUniko"] = function ()
    {
        this.setActive(true)
        if (this.hidden())
        {
            this.show()
        }
        this.uniko.show()
        ked.session.set('funcol▸active',this.active)
        return this.redraw()
    }

    funcol.prototype["colorpickerVisible"] = function ()
    {
        return this.visible() && this.active && this.colorpicker.visible()
    }

    funcol.prototype["layout"] = function (x, y, w, h)
    {
        var ph, uh

        ph = (this.colorpicker.visible() ? _k_.min(this.colorpicker.pickerHeight(),h - 1) : 0)
        if (ph < 1)
        {
            ph = 0
        }
        uh = (this.uniko.visible() ? _k_.min(this.uniko.height,h - ph - 1) : 0)
        if (uh < 1)
        {
            uh = 0
        }
        this.funtree.layout(x,y,w,h - ph - uh)
        this.sheeditor.layout(x,y,w,h - ph - uh)
        if (uh)
        {
            this.uniko.layout(x,y + h - ph - uh,w,uh)
        }
        if (ph)
        {
            this.colorpicker.layout(x,y + h - ph,w,ph)
        }
        this.resizer.layout(x,y,1,h)
        return funcol.__super__.layout.call(this,x,y,w,h)
    }

    funcol.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed() || !this.active)
        {
            return
        }
        this.cells.fill_rect(0,1,-1,-1,' ',null,theme.funtree.bg)
        this.cells.fill_rect(0,0,-1,0,' ',null,theme.gutter.bg)
        this.funtree.draw()
        this.sheeditor.draw()
        if (this.uniko.visible())
        {
            this.uniko.draw()
        }
        if (this.colorpicker.visible())
        {
            this.colorpicker.draw()
        }
        this.resizer.draw()
        return funcol.__super__.draw.call(this)
    }

    funcol.prototype["onContext"] = function (event)
    {
        if (!this.hover)
        {
            return
        }
        console.log(`funcol.onContext: ${this.hover}`,event)
    }

    funcol.prototype["focusTree"] = function ()
    {
        if (this.sheeditor.visible())
        {
            return this.sheeditor.grabFocus()
        }
        else
        {
            return this.funtree.grabFocus()
        }
    }

    funcol.prototype["onResizer"] = function (cell)
    {
        if (cell[0])
        {
            return post.emit('view.size',this.name,'left',-cell[0])
        }
    }

    funcol.prototype["onFuncolResize"] = function ()
    {
        return this.resizer.doDrag = true
    }

    funcol.prototype["onFuncolToggle"] = function ()
    {
        var cols

        delete this.imageCollapsed
        this.toggle()
        this.setActive(this.visible())
        ked.session.set('funcol▸active',this.active)
        cols = _k_.max(16,parseInt(this.cells.screen.cols / 6))
        post.emit('view.size',this.name,'left',((this.hidden() ? -this.cells.cols : cols - this.cells.cols)))
        if (this.hidden())
        {
            return post.emit('focus','editor')
        }
        else
        {
            return this.focusTree()
        }
    }

    funcol.prototype["onFuncolShow"] = function ()
    {
        if (this.hidden())
        {
            return this.onFuncolToggle()
        }
        else
        {
            return this.focusTree()
        }
    }

    funcol.prototype["onKey"] = function (key, event)
    {
        if (this.hidden() || this.collapsed() || !this.active)
        {
            return
        }
        switch (key)
        {
            case 'shift+alt+cmd+[':
                return post.emit('view.size',this.name,'left',1)

            case 'shift+alt+cmd+]':
                return post.emit('view.size',this.name,'left',-1)

        }

        if (this.uniko.onKey(key,event))
        {
            return true
        }
        if (this.colorpicker.onKey(key,event))
        {
            return true
        }
        if (this.funtree.hasFocus())
        {
            return this.funtree.onKey(key,event)
        }
        if (this.sheeditor.hasFocus())
        {
            return this.sheeditor.onKey(key,event)
        }
    }

    return funcol
})()

export default funcol;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZnVuY29sLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9mdW5jb2wua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQU07SUFBSzs7T0FDaEIsWUFBWjtPQUFrQixZQUFsQjs7T0FDWSxXQUFQOztPQUNPLFdBQWY7T0FBb0IsY0FBcEI7O09BQ2UsY0FBQTtPQUFRLGdCQUFBO09BQVUsa0JBQUE7T0FBWSxZQUFBOzs7QUFDbkQsVUFBRDs7dUJBQVE7YUFDSixRQUFJLFFBQVEsUUFBTzs7UUFBaEI7UUFBUTs7Ozs7Ozs7Ozs7Ozs7OzsrQ0FFRCxLQUFDLE9BQU8sU0FBUztRQUV2QixLQUFDLFlBQWdCO1FBQ2pCLEtBQUMsZUFBZ0I7UUFDakIsS0FBQyxnQkFBZ0I7UUFFakIsS0FBQyxjQUFjO1FBRWYsS0FBQyxjQUFrQixRQUFZLEtBQUMsVUFBa0IsS0FBQyxlQUFlO1FBQ2xFLEtBQUMsY0FBa0IsUUFBb0IsS0FBQyxVQUFVLEtBQUMsZ0JBQWdCO1FBQ25FLEtBQUMsZ0JBQWtCLFVBQVksS0FBQyxPQUFPLEtBQUMsVUFBVSxLQUFDLGlCQUFpQjtRQUNwRSxLQUFDLGtCQUFrQixZQUFZLEtBQUMsT0FBTyxLQUFDLFVBQVUsS0FBQztRQUNuRCxLQUFDLFlBQWtCLE1BQVksS0FBQyxPQUFPLEtBQUMsVUFBVSxLQUFDO1FBRW5ELEtBQUMsY0FBZSxLQUFDLFFBQVEsS0FBQyxNQUFNLEtBQUMsWUFBWSxLQUFDLFFBQVEsS0FBQztRQUN2RCxLQUFDLGNBQXFCLEtBQUMsTUFBTSxLQUFDLFlBQVksS0FBQyxRQUFRLEtBQUM7UUFFcEQsS0FBQyxRQUFRLEdBQUcsU0FBUyxLQUFDO1FBRXRCLEtBQUMsUUFBUSxTQUFTLEtBQWdCLE1BQU0sUUFBUTtRQUNoRCxLQUFDLFFBQVEsU0FBUyxRQUFnQixLQUFDLFFBQVEsTUFBTTtRQUNqRCxLQUFDLFFBQVEsU0FBUyxjQUFnQixLQUFDLFFBQVEsTUFBTTtRQUNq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
