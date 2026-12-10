var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, rpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s+=c} return s}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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

import view from "../base/view.js"
import crumbs from "../base/crumbs.js"
import bubble from "../base/bubble.js"

import titlefile from "./titlefile.js"
import titlenovim from "./titlenovim.js"
import titlemsg from "./titlemsg.js"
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
        this["onFileAction"] = this["onFileAction"].bind(this)
        this["droopCrumb"] = this["droopCrumb"].bind(this)
        this["onCrumbsAction"] = this["onCrumbsAction"].bind(this)
        this["onTabsAction"] = this["onTabsAction"].bind(this)
        this["onFileposAction"] = this["onFileposAction"].bind(this)
        this["onTitleFilepos"] = this["onTitleFilepos"].bind(this)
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
        this.crumbs = new crumbs(this.screen,'title_crumbs')
        this.titlefile = new titlefile(this.screen,'title_file')
        this.titlenovim = new titlenovim(this.screen,'title_novim',this.state.name)
        this.titlemsg = new titlemsg(this.screen,'title_msg')
        this.filepos = new bubble(this.screen,"title_bubble")
        this.titletabs = new titletabs(this.screen,'title_tabs',this.editor)
        this.titlenovim.on('action',this.onNovimAction)
        this.titlenovim.on('vinder',this.onVinderAction)
        this.crumbs.setColor('empty_left',this.color.gutter)
        this.crumbs.setColor('empty_right',theme.title.empty)
        this.filepos.setColor('empty',theme.title.empty)
        this.filepos.syntax = new fileposSyntax
        this.crumbs.on('action',this.onCrumbsAction)
        this.titlefile.on('action',this.onFileAction)
        this.filepos.on('action',this.onFileposAction)
        this.titletabs.on('action',this.onTabsAction)
        post.on('title.filepos',this.onTitleFilepos)
    }

    title.prototype["stop"] = function ()
    {
        if (this.droopTimer)
        {
            clearTimeout(this.droopTimer)
        }
        delete this.droopTimer
        post.removeListener('title.filepos',this.onTitleFilepos)
        return this.titlemsg.stop()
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

    title.prototype["onCrumbsAction"] = function (action, path, event)
    {
        switch (action)
        {
            case 'click':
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
        x = this.crumbs.cells.x + parseInt((crumb.cols[1] + crumb.cols[0]) / 2)
        return post.emit('droop.show',{files:files,pos:[x,this.crumbs.cells.y + 1]})
    }

    title.prototype["onFileAction"] = function (action, file)
    {
        switch (action)
        {
            case 'click':
                return post.emit('browse.dir',slash.dir(file),file)

        }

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
        var col, cret, fret, nret, row, sret, tret

        if (this.titlemsg.onMouse(event))
        {
            return {redraw:true}
        }
        cret = this.crumbs.onMouse(event)
        sret = this.titlefile.onMouse(event)
        fret = this.filepos.onMouse(event)
        tret = this.titletabs.onMouse(event)
        nret = this.titlenovim.onMouse(event)
        if (sret || cret || fret || tret || nret)
        {
            return sret || cret || fret || tret || nret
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
    
        if (_k_.empty(this.file))
        {
            this.crumbs.set('')
            this.titlefile.set('untitled')
            return
        }
        this.crumbs.set(slash.dir(this.file))
        return this.titlefile.set(this.file)
    }

    title.prototype["setDiff"] = function (file, label, ext = '')
    {
        this.file = file
    
        this.crumbs.set(this.file)
        return this.titlefile.set(label,false,ext)
    }

    title.prototype["layout"] = function (x, y, w, h)
    {
        title.__super__.layout.call(this,x,y,w,h)
    
        return this.fit()
    }

    title.prototype["fit"] = function ()
    {
        var crumbsMin, crumbsWant, cw, fixed, items, marks, mw, novimWant, nw, x, y, _233_40_, _233_79_

        this.titlefile.set((((_233_40_=this.titlefile.file) != null ? _233_40_ : '')),this.state.isDirty(),(((_233_79_=this.titlefile.ext) != null ? _233_79_ : '')))
        marks = this.marks()
        x = this.cells.x + this.gutter + 1
        y = this.cells.y
        this.crumbs.layout(x,y,9999,1)
        crumbsWant = this.crumbs.rounded.length
        crumbsMin = (crumbsWant ? _k_.min(crumbsWant,this.crumbs.split.slice(-1)[0].length + 2) : 0)
        novimWant = (mode.isActive(this.state,'novim') ? this.titlenovim.want() : 0)
        fixed = this.gutter + 1 + this.titlefile.rounded.length + this.filepos.rounded.length + marks.length + 2
        this.titletabs.fit(this.cells.cols - fixed - crumbsMin - this.titlemsg.minWidth())
        fixed += this.titletabs.rounded.length
        items = [{want:novimWant},{want:this.titlemsg.want(),min:this.titlemsg.minWidth()},{want:crumbsWant,min:crumbsMin}]
        ;[nw,mw,cw] = this.hbox_shrink(items,this.cells.cols - fixed)
        this.widths = {novim:nw,message:mw,crumbs:cw}
        this.crumbs.layout(x,y,cw,1)
        this.crumbs.layout(x,y,this.crumbs.rounded.length,1)
        x += this.crumbs.rounded.length
        this.titlefile.layout(x,y,this.titlefile.rounded.length,1)
        x += this.titlefile.rounded.length
        this.filepos.layout(x,y,this.filepos.rounded.length,1)
        x += this.filepos.rounded.length + marks.length
        this.titletabs.layout(x,y,this.titletabs.rounded.length,1)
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
        this.crumbs.draw()
        this.titlefile.draw()
        this.filepos.draw()
        this.titletabs.draw()
        x += this.crumbs.rounded.length
        x += this.titlefile.rounded.length
        x += this.filepos.rounded.length
        var list = _k_.list(marks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_][0]
            fg = list[_a_][1]
            bg = list[_a_][2]
            add(ch,fg,bg)
        }
        x += this.titletabs.rounded.length
        novimX = x + 1
        msgW = this.widths.message
        msgX = cols - 1 - msgW
        for (ci = x; ci < cols - 1; ci++)
        {
            add(' ',null,'dark')
        }
        add('','dark',this.color.gutter)
        this.titlemsg.draw(this.cells.x + msgX,this.cells.y,msgW)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvdGl0bGUvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQU07SUFBSztJQUFLOztPQUNyQixXQUFQOztPQUNPLGNBQU47O09BQ00sV0FBWjs7T0FDWSxZQUFaO09BQWtCLFlBQWxCOztPQUNZLFdBQWY7T0FBb0IsYUFBcEI7T0FBMkIsYUFBM0I7O09BQ2UsZ0JBQUE7T0FBVSxpQkFBQTtPQUFXLGVBQUE7T0FBUyxnQkFBQTs7O0FBQ25ELGlCQUFEOzthQUNJOzs7UUFFSSxLQUFDO1FBQ0QsS0FBQyxNQUFNLFNBQVMsTUFBTSxNQUFNO1FBQzVCLEtBQUMsTUFBTSxTQUFTLE1BQU0sT0FBTyxLQUFDLE1BQU0sT0FBTzs7OzZCQUUvQyx1QkFBVSxHQUFFLEdBQUU7O2dCQUVIOztpQkFDSDt1QkFBTSxLQUFDLE1BQU07Ozt1QkFDUCxLQUFDLE1BQU07Ozs7O1dBWHhCOzs7O0FBYUEsU0FBRDs7c0JBQU87YUFLSCxPQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7OzhDQUVELEtBQUMsT0FBTztRQUVkLEtBQUMsUUFBVyxLQUFDLE9BQU87UUFDcEIsS0FBQyxTQUFXO1FBQ1osS0FBQyxPQUFXO1FBQ1osS0FBQyxXQUFXO1FBQ1osS0FBQyxZQUFZO1FBQ2IsS0FBQztRQUNELEtBQUM7UUFFRCxLQUFDLFlBQVk7UUFFYixLQUFDLGNBQWM7UUFFZixLQUFDLFNBQVMsU0FBUyxNQUFNLE9BQU87UUFFaEMsS0FBQyxhQUFpQixPQUFZLEtBQUMsT0FBTztRQUN0QyxLQUFDLGdCQUFpQixVQUFZLEtBQUMsT0FBTztRQUN0QyxLQUFDLGlCQUFpQixXQUFZLEtBQUMsT0FBTyxjQUFjLEtBQUMsTUFBTTtRQUMzRCxLQUFDLGVBQWlCLFNBQVksS0FBQyxPQUFPO1FBQ3RDLEtBQUMsY0FBaUIsT0FBWSxLQUFDLE9BQU87UUFDdEMsS0FBQyxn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
