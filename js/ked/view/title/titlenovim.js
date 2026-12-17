var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, rpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s+=c} return s}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var titlenovim

import kxk from "../../../kxk.js"
let slash = kxk.slash
let post = kxk.post

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import view from "../base/view.js"
import input from "../base/input.js"


titlenovim = (function ()
{
    _k_.extend(titlenovim, view)
    function titlenovim (screen, name, stateName)
    {
        this.screen = screen
        this.name = name
    
        this["want"] = this["want"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onError"] = this["onError"].bind(this)
        this["onMacroStop"] = this["onMacroStop"].bind(this)
        this["onMacroStart"] = this["onMacroStart"].bind(this)
        this["onSearchPosition"] = this["onSearchPosition"].bind(this)
        this["onExecute"] = this["onExecute"].bind(this)
        this["onPending"] = this["onPending"].bind(this)
        this["onVinderAction"] = this["onVinderAction"].bind(this)
        this["onInputAction"] = this["onInputAction"].bind(this)
        this["onSearchText"] = this["onSearchText"].bind(this)
        this["onExText"] = this["onExText"].bind(this)
        this["onSearchStart"] = this["onSearchStart"].bind(this)
        this["onExStart"] = this["onExStart"].bind(this)
        titlenovim.__super__.constructor.call(this,this.screen,this.name)
        this.stateName = stateName
        this.input = new input(this.screen,`${this.name}_input`)
        this.vinder = new input(this.screen,`${this.name}_vinder`)
        this.input.on('action',this.onInputAction)
        this.vinder.on('action',this.onVinderAction)
        this.input.hide()
        this.vinder.hide()
        this.setColor('bg',theme.novim.bg)
        this.setColor('fg',theme.novim.text)
        this.setColor('empty',theme.title.empty)
        this.input.setColor('bg',theme.novim.pending.bg)
        this.input.setColor('bg_blur',theme.novim.pending.bg)
        this.input.setColor('bg_focus',theme.novim.pending.bg)
        this.input.setColor('empty',theme.novim.pending.bg)
        this.vinder.setColor('bg',theme.novim.pending.bg)
        this.vinder.setColor('bg_blur',theme.novim.pending.bg)
        this.vinder.setColor('bg_focus',theme.novim.pending.bg)
        this.vinder.setColor('empty',theme.novim.pending.bg)
        this.pointerType = 'default'
        this.novimText = 'novim'
        post.on('novim.execute',this.onExecute)
        post.on('novim.pending',this.onPending)
        post.on('novim.error',this.onError)
        post.on('novim.ex.start',this.onExStart)
        post.on('novim.search.start',this.onSearchStart)
        post.on('novim.ex.text',this.onExText)
        post.on('novim.search.text',this.onSearchText)
        post.on('novim.search.position',this.onSearchPosition)
        post.on('novim.macro.start',this.onMacroStart)
        post.on('novim.macro.stop',this.onMacroStop)
    }

    titlenovim.prototype["onExStart"] = function (start)
    {
        if (start.state !== this.stateName)
        {
            return
        }
        if (this.vinder.visible())
        {
            this.vinder.hide()
        }
        this.input.set(start.text)
        this.input.state.moveCursors('eol')
        this.setColor('bg',theme.novim.pending.bg)
        this.setColor('fg',theme.novim.pending.fg)
        this.input.show()
        this.input.grabFocus()
        this.layoutInput(this.input)
        post.emit('redraw')
        return true
    }

    titlenovim.prototype["onSearchStart"] = function (start)
    {
        if (start.state !== this.stateName)
        {
            return
        }
        if (this.input.visible())
        {
            this.input.hide()
        }
        this.vinder.set(start.text)
        this.vinder.selectAll()
        this.vinder.state.moveCursors('eol')
        this.setColor('bg',theme.novim.pending.bg)
        this.setColor('fg',theme.novim.pending.fg)
        this.vinder.show()
        this.vinder.grabFocus()
        this.layoutInput(this.vinder)
        post.emit('redraw')
        return true
    }

    titlenovim.prototype["onExText"] = function (update)
    {
        if (update.state !== this.stateName)
        {
            return
        }
        this.input.set(update.text)
        this.input.state.moveCursors('eol')
        return true
    }

    titlenovim.prototype["onSearchText"] = function (update)
    {
        if (update.state !== this.stateName)
        {
            return
        }
        this.vinder.set(update.text)
        this.vinder.state.moveCursors('eol')
        return true
    }

    titlenovim.prototype["onInputAction"] = function (action, text)
    {
        switch (action)
        {
            case 'submit':
            case 'cancel':
                this.input.hide()
                this.novimText = ''
                this.emit('action',action,text)
                break
            case 'change':
                this.emit('action','change',text)
                break
        }

        return true
    }

    titlenovim.prototype["onVinderAction"] = function (action, text)
    {
        switch (action)
        {
            case 'submit':
            case 'cancel':
                this.vinder.hide()
                this.novimText = ''
                this.emit('vinder',action,text)
                break
            case 'change':
                this.emit('vinder','change',text)
                break
        }

        return true
    }

    titlenovim.prototype["onPending"] = function (pending)
    {
        var t, _144_24_, _146_27_, _147_26_, _148_28_, _149_30_

        this.setColor('bg',theme.novim.pending.bg)
        this.setColor('fg',theme.novim.pending.fg)
        t = ((_144_24_=pending.op) != null ? _144_24_ : '')
        t += ' '
        t += ((_146_27_=pending.count) != null ? _146_27_ : '')
        t += ((_147_26_=pending.area) != null ? _147_26_ : '')
        t += ((_148_28_=pending.prefix) != null ? _148_28_ : '')
        t += ((_149_30_=pending.register) != null ? _149_30_ : '')
        return this.novimText = t
    }

    titlenovim.prototype["onExecute"] = function (execute)
    {
        var t

        this.setColor('bg',theme.novim.execute.bg)
        this.setColor('fg',theme.novim.execute.fg)
        t = execute.operator
        if (execute.count)
        {
            t += ' ' + execute.count
        }
        if (execute.motion)
        {
            if (execute.motion.kind === 'textObject')
            {
                if (execute.motion.area)
                {
                    t += ' ' + execute.motion.area
                }
                if (execute.motion.target)
                {
                    t += ' ' + execute.motion.target
                }
            }
            else
            {
                t += ' ' + execute.motion.kind
            }
        }
        return this.novimText = t
    }

    titlenovim.prototype["onSearchPosition"] = function (position)
    {
        if (position.state !== this.stateName)
        {
            return
        }
        this.setColor('bg',theme.novim.execute.bg)
        this.setColor('fg',theme.novim.execute.fg)
        return this.novimText = `${position.current}/${position.total}`
    }

    titlenovim.prototype["onMacroStart"] = function (macro)
    {
        if (macro.state !== this.stateName)
        {
            return
        }
        this.setColor('bg',theme.novim.execute.bg)
        this.setColor('fg',theme.novim.execute.fg)
        return this.novimText = `recording @${macro.register}`
    }

    titlenovim.prototype["onMacroStop"] = function (macro)
    {
        if (macro.state !== this.stateName)
        {
            return
        }
        if (!this.novimText.startsWith('recording @'))
        {
            return
        }
        return this.novimText = `recorded @${macro.register}`
    }

    titlenovim.prototype["onError"] = function (err)
    {
        this.setColor('bg',theme.novim.error.bg)
        this.setColor('fg',theme.novim.error.fg)
        return this.novimText = err
    }

    titlenovim.prototype["onMouse"] = function (event)
    {
        if (this.vinder.visible())
        {
            return this.vinder.onMouse(event)
        }
        if (!this.input.visible())
        {
            return false
        }
        return this.input.onMouse(event)
    }

    titlenovim.prototype["onKey"] = function (key, event)
    {
        var action, combo, _204_28_

        combo = ((_204_28_=event.combo) != null ? _204_28_ : key)
        if (_k_.in(combo,['up','down']))
        {
            action = (combo === 'up' ? 'historyUp' : 'historyDown')
            if (this.vinder.visible())
            {
                this.emit('vinder',action,this.vinder.current())
                return true
            }
            if (this.input.visible())
            {
                this.emit('action',action,this.input.current())
                return true
            }
        }
        if (this.vinder.visible())
        {
            return this.vinder.onKey(key,event)
        }
        return this.input.onKey(key,event)
    }

    titlenovim.prototype["layout"] = function (x, y, w, h)
    {
        titlenovim.__super__.layout.call(this,x,y,w,h)
    
        this.layoutInput(this.input)
        return this.layoutInput(this.vinder)
    }

    titlenovim.prototype["want"] = function ()
    {
        return ((this.input.visible() || this.vinder.visible()) ? 24 : this.novimText.length + 2)
    }

    titlenovim.prototype["layoutInput"] = function (input)
    {
        return input.layout(this.cells.x + 1,this.cells.y,_k_.max(0,this.cells.cols - 2),1)
    }

    titlenovim.prototype["draw"] = function (x, w)
    {
        if (this.hidden())
        {
            return
        }
        titlenovim.__super__.draw.call(this)
        this.layout(x,0,w,1)
        if (this.vinder.visible())
        {
            this.layoutInput(this.vinder)
            this.vinder.draw()
            return this.drawFrame()
        }
        else if (this.input.visible())
        {
            this.layoutInput(this.input)
            this.input.draw()
            return this.drawFrame()
        }
        else
        {
            return this.drawText()
        }
    }

    titlenovim.prototype["drawFrame"] = function ()
    {
        var bg, fg

        fg = this.color.bg
        bg = this.color.empty
        this.cells.set(0,0,'',fg,bg)
        return this.cells.set(this.cells.cols - 1,0,'',fg,bg)
    }

    titlenovim.prototype["drawText"] = function ()
    {
        var bg, ch, fg, xo

        this.rounded = `${_k_.rpad(this.cells.cols - 2,this.novimText)}`
        bg = this.color.bg
        fg = this.color.fg
        var list = _k_.list(this.rounded)
        for (xo = 0; xo < list.length; xo++)
        {
            ch = list[xo]
            if (_k_.in(ch,''))
            {
                this.cells.set(xo,0,ch,bg,this.color.empty)
            }
            else
            {
                this.cells.set(xo,0,ch,fg,bg)
            }
        }
    }

    return titlenovim
})()

export default titlenovim;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGVub3ZpbS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy90aXRsZS90aXRsZW5vdmltLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQU07SUFBTTs7T0FDTixZQUFUO09BQWUsWUFBZjs7T0FDUyxXQUFaO09BQWlCLFlBQWpCOzs7QUFFTixjQUFEOzsyQkFBWTthQVNSLFlBQUksUUFBUSxNQUFLOztRQUFkO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7OzttREFFRCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUMsWUFBWTtRQUNiLEtBQUMsWUFBZ0IsTUFBTSxLQUFDLFVBQVUsS0FBQztRQUNuQyxLQUFDLGFBQWdCLE1BQU0sS0FBQyxVQUFVLEtBQUM7UUFFbkMsS0FBQyxNQUFNLEdBQUksU0FBUyxLQUFDO1FBQ3JCLEtBQUMsT0FBTyxHQUFHLFNBQVMsS0FBQztRQUVyQixLQUFDLE1BQU07UUFDUCxLQUFDLE9BQU87UUFFUixLQUFDLFNBQVMsS0FBUyxNQUFNLE1BQU07UUFDL0IsS0FBQyxTQUFTLEtBQVMsTUFBTSxNQUFNO1FBQy9CLEtBQUMsU0FBUyxRQUFTLE1BQU0sTUFBTTtRQUUvQixLQUFDLE1BQU0sU0FBUyxLQUFXLE1BQU0sTUFBTSxRQUFRO1FBQy9DLEtBQUMsTUFBTSxTQUFTLFVBQVcsTUFBTSxNQUFNLFFBQVE7UUFDL0MsS0FBQyxNQUFNLFNBQVMsV0FBVyxNQUFNLE1BQU0sUUFBUTtRQUMvQyxLQUFDLE1BQU0sU0FBUyxRQUFXLE1BQU0sTUFBTSxRQUFRO1FBRS9DLEtBQUMsT0FBTyxTQUFTLEtBQVcsTUFBTSxNQUFNLFFBQVE7UUFDaEQsS0FBQyxPQUFPLFNBQVMsVUFBVyxNQUFNLE1BQU0sUUFBUTtRQUNoRCxLQUFDLE9BQU8sU0FBUyxXQUFXLE1BQU0sTUFBTSxRQUFRO1FBQ2hELEtBQUMsT0FBTyxTQUFTLFFBQVcsTUFBTSxNQUFNLFFBQVE7UUFFaEQsS0FBQyxjQUFjO1FBQ2YsS0FBQyxZQUFjO1FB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
