var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
        this["close"] = this["close"].bind(this)
        this["reveal"] = this["reveal"].bind(this)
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

    funcol.prototype["reveal"] = function ()
    {
        delete this.imageCollapsed
        this.setActive(true)
        if (this.hidden())
        {
            this.show()
        }
        ked.session.set('funcol▸active',this.active)
        if (this.cells.cols < 16)
        {
            return this.cells.cols = _k_.max(16,parseInt(this.cells.screen.cols / 6))
        }
    }

    funcol.prototype["close"] = function ()
    {
        if (this.active)
        {
            return this.onFuncolToggle()
        }
    }

    funcol.prototype["showColorpicker"] = function (hexl, opt = {focus:true})
    {
        this.reveal()
        this.colorpicker.show(hexl,opt)
        return this.redraw()
    }

    funcol.prototype["showUniko"] = function ()
    {
        this.reveal()
        this.uniko.show()
        return this.redraw()
    }

    funcol.prototype["colorpickerVisible"] = function ()
    {
        return this.visible() && this.active && this.colorpicker.visible()
    }

    funcol.prototype["layout"] = function (x, y, w, h)
    {
        var keep, ph, uh

        keep = (this.sheeditor.visible() ? _k_.clamp(0,h,this.sheeditor.sheenode.height) : 1)
        ph = (this.colorpicker.visible() ? _k_.clamp(0,this.colorpicker.pickerHeight(),h - keep) : 0)
        uh = (this.uniko.visible() ? _k_.clamp(0,this.uniko.height,h - keep - ph) : 0)
        this.funtree.layout(x,y,w,h - ph - uh)
        this.sheeditor.layout(x,y,w,h - ph - uh)
        if (uh)
        {
            this.uniko.layout(x,y + h - ph - uh,w,uh)
        }
        this.colorpicker.layout(x,y + h - ph,w,ph)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZnVuY29sLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2NvbG1ucy9mdW5jb2wua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQU07SUFBSzs7T0FDaEIsWUFBWjtPQUFrQixZQUFsQjs7T0FDWSxXQUFQOztPQUNPLFdBQWY7T0FBb0IsY0FBcEI7O09BQ2UsY0FBQTtPQUFRLGdCQUFBO09BQVUsa0JBQUE7T0FBWSxZQUFBOzs7QUFDbkQsVUFBRDs7dUJBQVE7YUFDSixRQUFJLFFBQVEsUUFBTzs7UUFBaEI7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7OytDQUVELEtBQUMsT0FBTyxTQUFTO1FBRXZCLEtBQUMsWUFBZ0I7UUFDakIsS0FBQyxlQUFnQjtRQUNqQixLQUFDLGdCQUFnQjtRQUVqQixLQUFDLGNBQWM7UUFFZixLQUFDLGNBQWtCLFFBQVksS0FBQyxVQUFrQixLQUFDLGVBQWU7UUFDbEUsS0FBQyxjQUFrQixRQUFvQixLQUFDLFVBQVUsS0FBQyxnQkFBZ0I7UUFDbkUsS0FBQyxnQkFBa0IsVUFBWSxLQUFDLE9BQU8sS0FBQyxVQUFVLEtBQUMsaUJBQWlCO1FBQ3BFLEtBQUMsa0JBQWtCLFlBQVksS0FBQyxPQUFPLEtBQUMsVUFBVSxLQUFDO1FBQ25ELEtBQUMsWUFBa0IsTUFBWSxLQUFDLE9BQU8sS0FBQyxVQUFVLEtBQUM7UUFFbkQsS0FBQyxjQUFlLEtBQUMsUUFBUSxLQUFDLE1BQU0sS0FBQyxZQUFZLEtBQUMsUUFBUSxLQUFDO1FBQ3ZELEtBQUMsY0FBcUIsS0FBQyxNQUFNLEtBQUMsWUFBWSxLQUFDLFFBQVEsS0FBQztRQUVwRCxLQUFDLFFBQVEsR0FBRyxTQUFTLEtBQUM7UUFFdEIsS0FBQyxRQUFRLFNBQVMsS0FBZ0IsTUFBTSxRQUFRO1FBQ2hELEtBQUMsUUFBUSxTQUFTLFFBQWdCLEtBQUMsUUFBUSxNQUFNO1FBQ2pELEtBQUMsUUFBUSxTQUFTLGNBQWdCLEtBQUMsUUFBUSxNQUFNO1FBQ2pELEtBQUMsUUFBUSxTQUFTLGVBQWdCLEtBQUMsUUFBUSxNQUFNO1FBQ2pELEtBQUMsUUFBUSxPQUFPLFNBQVMsS0FBUyxLQUFDLFFBQVEsTUFBTTtRQUVqRCxLQUFDLFFBQVEsU0FBUyxLQUFnQixLQUFDLFFBQVEsTUFBTTtRQUVqRCxLQUFLLEdBQUcsZ0JBQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLGdCQUFvQixLQUFDO1FBQzdCLEtBQUssR0FBRyxnQkFBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsY0FBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsZUFBb0IsS0FBQztRQUM3QixLQUFLLEdBQUcsbUJBQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLGFBQW9CLEtBQUM7UUFDN0IsS0FBSyxHQUFHLGNBQW9CLEtBQUM7OztzQkFFakMsMkJBQWM7O1lBRVAsS0FBQyxPQUFPLE1BQU07O1lBQ2IsS0FBQzs7OztZQUVELEtBQUM7O2FBRUYsS0FBQyxPQUFPLE1BQU07O1lBQ2IsS0FBQyxVQUFVO21CQUNYLEtBQUMsUUFBUTs7OztZQUVULEtBQUMsVUFBVTtZQUNYLEtBQUMsUUFBUTttQkFDVCxLQUFDLFlBQVk7Ozs7c0JBRXJCOztZQUVVLEtBQUMsbUJBQXNCLEtBQUMsVUFBVSxLQUFDOzs7O1FBRXpDLEtBQUMsaUJBQWlCO1FBQ2xCLEtBQUM7ZUFDRCxLQUFDLFVBQVU7OztzQkFFZjs7YUFFYyxLQUFDOzs7O2VBRUosS0FBQztRQUNSLEtBQUMsVUFBVTtZQUN5QyxLQUFDLE1BQU0sT0FBTzs7WUFBbEUsS0FBQyxNQUFNLGVBQVcsWUFBTyxLQUFDLE1BQU0sT0FBTyxPQUFPOztlQUM5QyxLQUFDOzs7c0JBRUwsNkJBQWdCOztzQkFFQSxPQUFPOzs7O1lBRWhCLE9BQU8sT0FBTzs7WUFDYixLQUFDLFVBQVU7WUFDWCxLQUFDOztlQUVMLElBQUksUUFBUSxJQUFJLFNBQVMsT0FBTzs7O3NCQUVwQzs7ZUFFVyxLQUFDO1FBQ1IsS0FBQyxVQUFVO1lBQ0EsS0FBQzs7WUFBWixLQUFDOztRQUNELElBQUksUUFBUSxJQUFJLGdCQUFnQixLQUFDO1lBQ21CLEtBQUMsTUFBTSxPQUFPOzttQkFBbEUsS0FBQyxNQUFNLGVBQVcsWUFBTyxLQUFDLE1BQU0sT0FBTyxPQUFPOzs7O3NCQUVsRDs7WUFFTyxLQUFDOzttQkFBUyxLQUFDOzs7O3NCQUVsQiw4QkFBaUIsTUFBSyxPQUFJLE1BQU07O1FBRTVCLEtBQUM7UUFDRCxLQUFDLFlBQVksS0FBSyxLQUFLO2VBQ3ZCLEtBQUM7OztzQkFFTDs7UUFFSSxLQUFDO1FBQ0QsS0FBQyxNQUFNO2VBQ1AsS0FBQzs7O3NCQUVMOztlQUF1QixLQUFDLGFBQWMsS0FBQyxVQUFXLEtBQUMsWUFBWTs7O3NCQUUvRCxxQkFBUSxHQUFFLEdBQUUsR0FBRTs7OztRQUVWLFFBQU8sS0FBQyxVQUFVLHNCQUFrQixFQUFFLEVBQUUsS0FBQyxVQUFVLFNBQVMsVUFBVTtRQUV0RSxNQUFLLEtBQUMsWUFBWSxzQkFBa0IsRUFBRSxLQUFDLFlBQVksZUFBZSxJQUFFLFFBQVE7UUFDNUUsTUFBSyxLQUFDLE1BQU0sc0JBQXdCLEVBQUUsS0FBQyxNQUFNLE9BQU8sSUFBRSxPQUFLLE1BQWlCO1FBRTVFLEtBQUMsUUFBUSxPQUFXLEVBQUUsRUFBRSxFQUFFLElBQUUsS0FBRztRQUMvQixLQUFDLFVBQVUsT0FBUyxFQUFFLEVBQUUsRUFBRSxJQUFFLEtBQUc7WUFDUzs7WUFBeEMsS0FBQyxNQUFNLE9BQWEsRUFBRSxJQUFFLElBQUUsS0FBRyxHQUFHLEVBQUU7O1FBQ2xDLEtBQUMsWUFBWSxPQUFPLEVBQUUsSUFBRSxJQUFFLEdBQUcsRUFBRTtRQUMvQixLQUFDLFFBQVEsT0FBVyxFQUFFLEVBQUUsRUFBRTtpREFFcEIsRUFBRSxFQUFFLEVBQUU7OztzQkFFaEI7O1lBRVUsS0FBQyxZQUFZLEtBQUMsZ0JBQW1CLEtBQUM7Ozs7UUFFeEMsS0FBQyxNQUFNLFVBQVUsRUFBRSxFQUFFLEdBQUcsR0FBRyxJQUFJLEtBQUssTUFBTSxRQUFRO1FBQ2xELEtBQUMsTUFBTSxVQUFVLEVBQUUsRUFBRSxHQUFJLEVBQUUsSUFBSSxLQUFLLE1BQU0sT0FBTztRQUVqRCxLQUFDLFFBQVE7UUFDVCxLQUFDLFVBQVU7WUFDWSxLQUFDLE1BQU07O1lBQTlCLEtBQUMsTUFBTTs7WUFDZ0IsS0FBQyxZQUFZOztZQUFwQyxLQUFDLFlBQVk7O1FBQ2IsS0FBQyxRQUFROzs7O3NCQUliLHdCQUFXOzthQUVHLEtBQUM7Ozs7UUFFWCxpQ0FBeUIsS0FBQyxRQUFROzs7c0JBRXRDOztZQUVPLEtBQUMsVUFBVTs7bUJBQ1YsS0FBQyxVQUFVOzs7O21CQUVYLEtBQUMsUUFBUTs7OztzQkFFakIsd0JBQVc7O1lBQXVELEtBQUs7O21CQUFwRCxLQUFLLEtBQUssWUFBWSxLQUFDLEtBQUssUUFBUSxLQUFLOzs7O3NCQUM1RDs7ZUFBbUIsS0FBQyxRQUFRLFNBQVM7OztzQkFDckM7Ozs7ZUFFVyxLQUFDO1FBQ1IsS0FBQztRQUNELEtBQUMsVUFBVSxLQUFDO1FBQ1osSUFBSSxRQUFRLElBQUksZ0JBQWdCLEtBQUM7UUFDakMsZUFBVyxZQUFPLEtBQUMsTUFBTSxPQUFPLE9BQU87UUFDdkMsS0FBSyxLQUFLLFlBQVksS0FBQyxLQUFLLFNBQVEsS0FBQyxZQUFZLEtBQUMsTUFBTSxPQUFPLE9BQUssS0FBQyxNQUFNO1lBQ3hFLEtBQUM7O21CQUFXLEtBQUssS0FBSyxRQUFROzs7O21CQUNsQixLQUFDOzs7O3NCQUVwQjs7WUFFTyxLQUFDOzttQkFBVyxLQUFDOzs7O21CQUNELEtBQUM7Ozs7c0JBRXBCLG9CQUFPLEtBQUk7O1lBRUQsS0FBQyxZQUFZLEtBQUMsZ0JBQW1CLEtBQUM7Ozs7Z0JBRWpDOztpQkFDSDt1QkFBc0IsS0FBSyxLQUFLLFlBQVksS0FBQyxLQUFLLE9BQVE7O2lCQUMxRDt1QkFBc0IsS0FBSyxLQUFLLFlBQVksS0FBQyxLQUFLLE9BQU87Ozs7WUFFbkQsS0FBQyxNQUFNLE1BQU0sSUFBSTs7bUJBQXpCOztZQUNRLEtBQUMsWUFBWSxNQUFNLElBQUk7O21CQUEvQjs7WUFFQyxLQUFDLFFBQVE7O21CQUFpQixLQUFDLFFBQVEsTUFBTSxJQUFJOztZQUM3QyxLQUFDLFVBQVU7O21CQUFlLEtBQUMsVUFBVSxNQUFNLElBQUk7Ozs7V0FwTHpEOzs7ZUFzTE0ifQ==
