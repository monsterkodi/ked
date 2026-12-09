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

    title.prototype["layout"] = function (x, y, w, h)
    {
        title.__super__.layout.call(this,x,y,w,h)
    
        return this.fit()
    }

    title.prototype["fit"] = function ()
    {
        var crumbsMin, crumbsWant, cw, fixed, items, marks, mw, novimWant, nw, x, y, _228_40_

        this.titlefile.set((((_228_40_=this.titlefile.file) != null ? _228_40_ : '')),this.state.isDirty())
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvdGl0bGUvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQU07SUFBSztJQUFLOztPQUNyQixXQUFQOztPQUNPLGNBQU47O09BQ00sV0FBWjs7T0FDWSxZQUFaO09BQWtCLFlBQWxCOztPQUNZLFdBQWY7T0FBb0IsYUFBcEI7T0FBMkIsYUFBM0I7O09BQ2UsZ0JBQUE7T0FBVSxpQkFBQTtPQUFXLGVBQUE7T0FBUyxnQkFBQTs7O0FBQ25ELGlCQUFEOzthQUNJOzs7UUFFSSxLQUFDO1FBQ0QsS0FBQyxNQUFNLFNBQVMsTUFBTSxNQUFNO1FBQzVCLEtBQUMsTUFBTSxTQUFTLE1BQU0sT0FBTyxLQUFDLE1BQU0sT0FBTzs7OzZCQUUvQyx1QkFBVSxHQUFFLEdBQUU7O2dCQUVIOztpQkFDSDt1QkFBTSxLQUFDLE1BQU07Ozt1QkFDUCxLQUFDLE1BQU07Ozs7O1dBWHhCOzs7O0FBYUEsU0FBRDs7c0JBQU87YUFLSCxPQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7OENBRUQsS0FBQyxPQUFPO1FBRWQsS0FBQyxRQUFXLEtBQUMsT0FBTztRQUNwQixLQUFDLFNBQVc7UUFDWixLQUFDLE9BQVc7UUFDWixLQUFDLFdBQVc7UUFDWixLQUFDLFlBQVk7UUFDYixLQUFDO1FBQ0QsS0FBQztRQUVELEtBQUMsWUFBWTtRQUViLEtBQUMsY0FBYztRQUVmLEtBQUMsU0FBUyxTQUFTLE1BQU0sT0FBTztRQUVoQyxLQUFDLGFBQWlCLE9BQVksS0FBQyxPQUFPO1FBQ3RDLEtBQUMsZ0JBQWlCLFVBQVksS0FBQyxPQUFPO1FBQ3RDLEtBQUMsaUJBQWlCLFdBQVksS0FBQyxPQUFPLGNBQWMsS0FBQyxNQUFNO1FBQzNELEtBQUMsZUFBaUIsU0FBWSxLQUFDLE9BQU87UUFDdEMsS0FBQyxjQUFpQixPQUFZLEtBQUMsT0FBTztRQUN0QyxLQUFDLGdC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
