var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isFunc: function (o) {return typeof o === 'function'}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, rpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s+=c} return s}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var fileposSyntax, title

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let kstr = kxk.kstr
let kseg = kxk.kseg
let nfs = kxk.nfs

import belt from "../../edit/tool/belt.js"

import filepos from "../../edit/mode/filepos.js"

import mode from "../../edit/mode.js"

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"
import icons from "../../theme/icons.js"

import view from "../base/view.js"
import crumps from "../base/crumps.js"
import bubble from "../base/bubble.js"
import msg from "../base/msg.js"

import titlenovim from "./titlenovim.js"
import titletabs from "./titletabs.js"


fileposSyntax = (function ()
{
    function fileposSyntax ()
    {
        this["getColor"] = this["getColor"].bind(this)
        this.color = {}
        this.color.number = theme.title.filepos
        this.color.symbol = color.darken(this.color.number,0.8)
    }

    fileposSyntax.prototype["getColor"] = function (x, y, ch)
    {
        switch (ch)
        {
            case '':
                return this.color.symbol

            default:
                return this.color.number
        }

    }

    return fileposSyntax
})()


title = (function ()
{
    _k_.extend(title, view)
    function title (screen, editor)
    {
        this.screen = screen
        this.editor = editor
    
        this["draw"] = this["draw"].bind(this)
        this["fit"] = this["fit"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["setDiff"] = this["setDiff"].bind(this)
        this["setFile"] = this["setFile"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onVinderAction"] = this["onVinderAction"].bind(this)
        this["onNovimAction"] = this["onNovimAction"].bind(this)
        this["droopCrumb"] = this["droopCrumb"].bind(this)
        this["onCrumpsAction"] = this["onCrumpsAction"].bind(this)
        this["onTabsAction"] = this["onTabsAction"].bind(this)
        this["onFileposAction"] = this["onFileposAction"].bind(this)
        this["onTitleFilepos"] = this["onTitleFilepos"].bind(this)
        this["msgMin"] = this["msgMin"].bind(this)
        this["msgWant"] = this["msgWant"].bind(this)
        this["noMsg"] = this["noMsg"].bind(this)
        this["clearMessage"] = this["clearMessage"].bind(this)
        this["onMessage"] = this["onMessage"].bind(this)
        this["onMessageClear"] = this["onMessageClear"].bind(this)
        this["onMsgAction"] = this["onMsgAction"].bind(this)
        this["stop"] = this["stop"].bind(this)
        title.__super__.constructor.call(this,this.screen,'title')
        this.state = this.editor.state
        this.gutter = 4
        this.file = ''
        this.drawTime = ''
        this.profiling = false
        this.fileposl = []
        this.fileoffs = []
        this.novimText = ''
        this.pointerType = 'pointer'
        this.setColor('gutter',theme.gutter.bg)
        this.crumps = new crumps(this.screen,'title_crumps')
        this.titlenovim = new titlenovim(this.screen,'title_novim',this.state.name)
        this.filepos = new bubble(this.screen,"title_bubble")
        this.titletabs = new titletabs(this.screen,'title_tabs',this.editor)
        this.msg = new msg(this.screen,'title_msg')
        this.titlenovim.on('action',this.onNovimAction)
        this.titlenovim.on('vinder',this.onVinderAction)
        this.crumps.fileStyle = 'row'
        this.crumps.setColor('empty',theme.title.empty)
        this.crumps.crumbs.setColor('empty_left',this.color.gutter)
        this.crumps.crumbs.setColor('empty_right',theme.title.empty)
        this.crumps.bubble.setColor('bg',theme.title.bg)
        this.crumps.bubble.setColor('hover',theme.hover.bg)
        this.filepos.setColor('empty',theme.title.empty)
        this.filepos.syntax = new fileposSyntax
        this.msg.setColor('empty',theme.title.dark)
        this.crumps.on('action',this.onCrumpsAction)
        this.filepos.on('action',this.onFileposAction)
        this.titletabs.on('action',this.onTabsAction)
        this.msg.on('action',this.onMsgAction)
        post.on('title.filepos',this.onTitleFilepos)
        post.on('message',this.onMessage)
        post.on('message.clear',this.onMessageClear)
    }

    title.prototype["stop"] = function ()
    {
        if (this.droopTimer)
        {
            clearTimeout(this.droopTimer)
        }
        delete this.droopTimer
        clearTimeout(this.msgTimer)
        post.removeListener('title.filepos',this.onTitleFilepos)
        post.removeListener('message',this.onMessage)
        return post.removeListener('message.clear',this.onMessageClear)
    }

    title.prototype["onMsgAction"] = function (action)
    {
        if (action === 'click')
        {
            if (_k_.isFunc(this.msg.click))
            {
                this.msg.click()
            }
            return this.clearMessage()
        }
    }

    title.prototype["onMessageClear"] = function (text)
    {
        if (this.msg.text === text)
        {
            return this.clearMessage()
        }
    }

    title.prototype["onMessage"] = function (text, opt)
    {
        var icon, parsed, timeout, _101_24_, _108_24_, _111_31_, _98_31_

        parsed = msg.parse(text,opt)
        icon = ((_98_31_=parsed.symbol) != null ? _98_31_ : icons[parsed.type])
        if (parsed.body)
        {
            ;(ked != null ? (_101_24_=ked.logfile) != null ? _101_24_.write(`${icon} ${parsed.text}\n${parsed.body}`) : undefined : undefined)
            post.emit('message.tab',parsed.text,parsed.body)
            return
        }
        this.msg.fill(text,opt)
        if (this.msg.type === 'error')
        {
            ;(ked != null ? (_108_24_=ked.logfile) != null ? _108_24_.write(`${icon} ${this.msg.text}`) : undefined : undefined)
        }
        clearTimeout(this.msgTimer)
        timeout = ((_111_31_=this.msg.timeout) != null ? _111_31_ : ((this.msg.type === 'error' ? 0 : 4000)))
        if (timeout)
        {
            this.msgTimer = setTimeout(this.clearMessage,timeout)
        }
        return post.emit('redraw')
    }

    title.prototype["clearMessage"] = function ()
    {
        clearTimeout(this.msgTimer)
        delete this.msg.text
        this.msg.hover = false
        return post.emit('redraw')
    }

    title.prototype["noMsg"] = function ()
    {
        return !(_k_.isStr(this.msg.text))
    }

    title.prototype["msgWant"] = function ()
    {
        return (this.noMsg() ? 0 : this.msg.want())
    }

    title.prototype["msgMin"] = function ()
    {
        return (this.noMsg() ? 0 : 3)
    }

    title.prototype["onTitleFilepos"] = function (fileposl, fileoffs)
    {
        this.fileposl = fileposl
        this.fileoffs = fileoffs
    
        if (this.fileposl.length > 1)
        {
            return this.filepos.set({tilde:`${(this.fileoffs ? this.fileposl.length - this.fileoffs - 1 : '')}${this.fileposl.length - 1}`})
        }
        else
        {
            return this.filepos.set(null)
        }
    }

    title.prototype["onFileposAction"] = function (action, item)
    {
        var files

        switch (action)
        {
            case 'leave':
                console.log('hide filepos files?')
                break
            case 'click':
                return post.emit('filepos.swapPrevious')

            case 'enter':
                if (filepos.fileposl.length > 1)
                {
                    files = filepos.fileposl.map(function (fp)
                    {
                        return fp[0]
                    })
                    files = files.reverse()
                    if (filepos.offset === 0)
                    {
                        files.shift()
                    }
                    return post.emit('droop.show',{files:files,pos:[this.filepos.cells.x + parseInt(this.filepos.cells.cols / 2),this.filepos.cells.y + 1]})
                }
                break
        }

    }

    title.prototype["onTabsAction"] = function (action, tab)
    {
        switch (action)
        {
            case 'click':
                return post.emit('tab.load',tab)

        }

    }

    title.prototype["onCrumpsAction"] = function (action, path, event)
    {
        switch (action)
        {
            case 'dir':
                clearTimeout(this.droopTimer)
                if (!_k_.empty(event.mods))
                {
                    return post.emit('browse.dir',path)
                }
                else
                {
                    return post.emit('dircol.root',path)
                }
                break
            case 'file':
                return post.emit('browse.dir',slash.dir(path),path)

            case 'enter':
                post.emit('droop.hide')
                clearTimeout(this.droopTimer)
                return this.droopTimer = setTimeout(((function (p, e)
                {
                    return (function ()
                    {
                        return this.droopCrumb(p,e)
                    }).bind(this)
                }).bind(this))(path,event),500)

            case 'leave':
                clearTimeout(this.droopTimer)
                return delete this.droopTimer

        }

    }

    title.prototype["droopCrumb"] = async function (path, crumb)
    {
        var files, x

        clearTimeout(this.droopTimer)
        delete this.droopTimer
        path = slash.untilde(path)
        files = await nfs.list(path,{recursive:false})
        x = this.crumps.cells.x + parseInt((crumb.cols[1] + crumb.cols[0]) / 2)
        return post.emit('droop.show',{files:files,pos:[x,this.crumps.cells.y + 1]})
    }

    title.prototype["onNovimAction"] = function (action, text)
    {
        var novim

        novim = mode.get(this.state,'novim')
        switch (action)
        {
            case 'submit':
                this.editor.grabFocus()
                return (novim != null ? novim.runEx(text) : undefined)

            case 'cancel':
                this.editor.grabFocus()
                return (novim != null ? novim.cancelEx() : undefined)

            case 'change':
                return (novim != null ? novim.exChanged(text) : undefined)

            case 'historyUp':
                return (novim != null ? novim.historyUp('ex',text) : undefined)

            case 'historyDown':
                return (novim != null ? novim.historyDown('ex',text) : undefined)

        }

    }

    title.prototype["onVinderAction"] = function (action, text)
    {
        var novim

        novim = mode.get(this.state,'novim')
        switch (action)
        {
            case 'submit':
                (novim != null ? novim.commitSearch() : undefined)
                return this.editor.grabFocus()

            case 'cancel':
                this.editor.grabFocus()
                return (novim != null ? novim.cancelSearch() : undefined)

            case 'change':
                return (novim != null ? novim.searchChanged(text) : undefined)

            case 'historyUp':
                return (novim != null ? novim.historyUp('search',text) : undefined)

            case 'historyDown':
                return (novim != null ? novim.historyDown('search',text) : undefined)

        }

    }

    title.prototype["onKey"] = function (key, event)
    {
        if (this.titlenovim.onKey(key,event))
        {
            return true
        }
        return false
    }

    title.prototype["onMouse"] = function (event)
    {
        var col, cret, fret, nret, row, tret

        if (this.msg.onMouse(event))
        {
            return {redraw:true}
        }
        cret = this.crumps.onMouse(event)
        fret = this.filepos.onMouse(event)
        tret = this.titletabs.onMouse(event)
        nret = this.titlenovim.onMouse(event)
        if (cret || fret || tret || nret)
        {
            return cret || fret || tret || nret
        }
        title.__super__.onMouse.call(this,event)
        ;[col,row] = this.eventCell(event)
        if (this.hover)
        {
            post.emit('pointer',this.pointerType)
        }
        switch (event.type)
        {
            case 'press':
                if (this.hover)
                {
                    if ((0 <= col && col < 4))
                    {
                        post.emit('dircol.toggle')
                        return {redraw:true}
                    }
                    if ((this.cells.cols - 12 <= col && col < this.cells.cols))
                    {
                        post.emit('funcol.toggle')
                        return {redraw:true}
                    }
                }
                break
        }

        return this.hover
    }

    title.prototype["setFile"] = function (file)
    {
        this.file = file
    
        return this.crumps.set(((!_k_.empty((this.file)) ? this.file : 'untitled')))
    }

    title.prototype["setDiff"] = function (file, label, ext = '')
    {
        this.file = file
    
        return this.crumps.set(this.file,{dir:this.file,label:label,ext:ext})
    }

    title.prototype["layout"] = function (x, y, w, h)
    {
        title.__super__.layout.call(this,x,y,w,h)
    
        return this.fit()
    }

    title.prototype["fit"] = function ()
    {
        var crumbsMin, crumbsWant, cw, fixed, items, marks, mw, novimWant, nw, x, y

        this.crumps.setIcon('file',((this.state.isDirty() ? '●' : null)),theme.title.dirty)
        marks = this.marks()
        x = this.cells.x + this.gutter + 1
        y = this.cells.y
        crumbsWant = this.crumps.want()
        crumbsMin = this.crumps.min()
        novimWant = (mode.isActive(this.state,'novim') ? this.titlenovim.want() : 0)
        fixed = this.gutter + 1 + this.filepos.rounded.length + marks.length + 2
        this.titletabs.fit(this.cells.cols - fixed - crumbsMin - this.msgMin())
        fixed += this.titletabs.width
        items = [{want:novimWant},{want:this.msgWant(),min:this.msgMin()},{want:crumbsWant,min:crumbsMin}]
        ;[nw,mw,cw] = this.hbox_shrink(items,this.cells.cols - fixed)
        this.widths = {novim:nw,message:mw,crumbs:cw}
        this.crumps.layout(x,y,cw,1)
        x += this.crumps.used()
        this.filepos.layout(x,y,this.filepos.rounded.length,1)
        x += this.filepos.rounded.length + marks.length
        this.titletabs.layout(x,y,this.titletabs.width,1)
        return marks
    }

    title.prototype["marks"] = function ()
    {
        var counter, m

        m = [['','dark','empty']]
        if (this.state.isDirty())
        {
            m = m.concat([['<','dirty','dark'],[' ','dirty','dark']])
        }
        if (this.state.hasRedo())
        {
            m.push(['>','redo','dark'])
        }
        m.push([' ','dark','dark'])
        if (this.profiling)
        {
            m = m.concat([['●','dirty','dark'],[' ','dark','dark']])
        }
        counter = function (n, sym, cls)
        {
            var i, t

            t = `${n}${sym}`
            for (i = 0; i < t.length; i++)
            {
                m.push([t[i],((i < t.length - 1 ? cls : color.darken(theme.title[cls]))),'dark'])
            }
        }
        if (this.state.s.cursors.length > 1)
        {
            counter(this.state.s.cursors.length,'♦','cur')
        }
        if (this.state.s.selections.length)
        {
            counter(this.state.s.selections.length,'≡','sel')
        }
        if (this.state.s.highlights.length)
        {
            counter(this.state.s.highlights.length,'❇','hil')
        }
        return m
    }

    title.prototype["draw"] = function ()
    {
        var add, bg, ch, ci, colno, cols, cursor, fg, marks, msgW, msgX, novimEnd, novimX, set, x, y

        if (this.hidden() || (_k_.empty(this.file) && _k_.empty(this.titletabs.tabs)))
        {
            return
        }
        marks = this.fit()
        x = 0
        y = 0
        cursor = this.state.mainCursor()
        cols = this.cells.cols
        set = (function (x, char, fg, bg)
        {
            if (_k_.isStr(fg))
            {
                fg = theme.title[fg]
            }
            if (_k_.isStr(bg))
            {
                bg = theme.title[bg]
            }
            this.cells.set(x,y,char,fg,bg)
            return 1
        }).bind(this)
        add = (function (char, fg, bg)
        {
            return x += set(x,char,fg,bg)
        }).bind(this)
        add('','col',this.color.gutter)
        colno = _k_.rpad(this.gutter - 1,`${cursor[0] + 1}`)
        fg = (cursor[0] ? 'fg' : 'col_zero')
        if (belt.isLinesPosOutside(this.state.s.lines,cursor))
        {
            fg = 'col_empty'
        }
        for (ci = 1; ci < this.gutter; ci++)
        {
            add(((ci - 1 < colno.length) ? colno[ci - 1] : ' '),fg,'col')
        }
        add('','col',this.color.gutter)
        this.crumps.draw()
        this.filepos.draw()
        this.titletabs.draw()
        x += this.crumps.used()
        x += this.filepos.rounded.length
        var list = _k_.list(marks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_][0]
            fg = list[_a_][1]
            bg = list[_a_][2]
            add(ch,fg,bg)
        }
        x += this.titletabs.width
        novimX = x + 1
        msgW = this.widths.message
        msgX = cols - 1 - msgW
        for (ci = x; ci < cols - 1; ci++)
        {
            add(' ',null,'dark')
        }
        add('','dark',this.color.gutter)
        if (this.noMsg() || msgW < 3)
        {
            this.msg.layout(0,0,0,0)
        }
        else
        {
            this.msg.layout(this.cells.x + msgX,this.cells.y,msgW,1)
            this.msg.draw()
        }
        novimEnd = (msgW ? msgX : cols)
        if (mode.isActive(this.state,'novim') && novimEnd - novimX > 2)
        {
            this.titlenovim.draw(this.cells.x + novimX,novimEnd - novimX)
        }
        if (false)
        {
            ci = _k_.clamp(0,3,parseInt((this.time / (1000 * 1000) - 8) / 8))
            ch = ' •'[ci]
            fg = [[32,32,32],[0,96,0],[255,0,0],[255,255,0]][ci]
            switch (ch)
            {
                case '•':
                    1
                    break
                case '':
                    1
                    break
                case '':
                    1
                    break
            }

            return set(cols - 2,ch,fg,'dark')
        }
    }

    return title
})()

export default title;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvdGl0bGUvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQU07SUFBSztJQUFLOztPQUNyQixXQUFQOztPQUNPLGNBQU47O09BQ00sV0FBWjs7T0FDWSxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLFdBQWY7T0FBb0IsYUFBcEI7T0FBMkIsYUFBM0I7T0FBa0MsVUFBbEM7O09BQ2UsaUJBQUE7T0FBVyxnQkFBQTs7O0FBRWhDLGlCQUFEOzthQUVJOzs7UUFFSSxLQUFDO1FBQ0QsS0FBQyxNQUFNLFNBQVMsTUFBTSxNQUFNO1FBQzVCLEtBQUMsTUFBTSxTQUFTLE1BQU0sT0FBTyxLQUFDLE1BQU0sT0FBTzs7OzZCQUUvQyx1QkFBVSxHQUFFLEdBQUU7O2dCQUVIOztpQkFDSDt1QkFBTSxLQUFDLE1BQU07Ozt1QkFDUCxLQUFDLE1BQU07Ozs7O1dBWnhCOzs7O0FBY0EsU0FBRDs7c0JBQU87YUFLSCxPQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzhDQUVELEtBQUMsT0FBTztRQUVkLEtBQUMsUUFBVyxLQUFDLE9BQU87UUFDcEIsS0FBQyxTQUFXO1FBQ1osS0FBQyxPQUFXO1FBQ1osS0FBQyxXQUFXO1FBQ1osS0FBQyxZQUFZO1FBQ2IsS0FBQztRQUNELEtBQUM7UUFFRCxLQUFDLFlBQVk7UUFFYixLQUFDLGNBQWM7UUFFZixLQUFDLFNBQVMsU0FBUyxNQUFNLE9BQU87UUFFaEMsS0FBQyxhQUFpQixPQUFZLEtBQUMsT0FBTztRQUN0QyxLQUFDLGlCQUFpQixXQUFZLEtBQUMsT0FBTyxjQUFjLEtBQUMsTUFBTTtRQUMzRCxLQUFDLGNBQWlCLE9BQVksS0FBQyxPQUFPO1FBQ3RDLEtBQUMsZ0JBQWlCLFVBQVksS0FBQyxPQUFPLGFBQWEsS0FBQztRQUNwRCxLQUFDLFVBQWlCLElBQVksS0FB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
