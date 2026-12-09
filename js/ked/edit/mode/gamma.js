var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var gamma

import kxk from "../../../kxk.js"
let slash = kxk.slash
let kseg = kxk.kseg
let post = kxk.post

import syntax from "../../util/syntax.js"

import belt from "../tool/belt.js"

import theme from "../../theme/theme.js"

import differfile from "../../view/menu/differfile.js"


gamma = (function ()
{
    function gamma (state)
    {
        this.state = state
    
        this["dissAt"] = this["dissAt"].bind(this)
        this.name = 'gamma'
        this.drows = []
        this.diss = []
        this.files = []
        this.patch = []
    }

    gamma.prototype["start"] = function ()
    {
        this.state.readOnly = true
        return this.state.syntax.setSpans(this.dissAt)
    }

    gamma.prototype["stop"] = function ()
    {
        var file

        this.state.syntax.setSpans(null)
        this.state.readOnly = false
        this.drows = []
        this.diss = []
        var list = _k_.list(this.files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            file.hide()
        }
    }

    gamma.prototype["dissAt"] = function (y)
    {
        return this.diss[y]
    }

    gamma.prototype["setRows"] = function (drows, patch, side, sources, root)
    {
        this.patch = patch
        this.side = side
        this.root = root
    
        var lines

        this.drows = drows
        this.diss = this.dissForRows(drows,this.patch,this.side,sources)
        lines = drows.map(function (r)
        {
            return (r.kind === 'file' ? differfile.textForPath(r.text) : r.text)
        })
        if (_k_.empty(lines))
        {
            lines = ['']
        }
        return this.state.loadLines(lines)
    }

    gamma.prototype["fileView"] = function (index)
    {
        var dfile

        if (!this.files[index])
        {
            dfile = new differfile(this.state.cells.screen,`${this.state.name}_file_${index}`)
            dfile.on('action',(function (action, path)
            {
                return this.activate(action,path,dfile.fi)
            }).bind(this))
            this.files[index] = dfile
        }
        return this.files[index]
    }

    gamma.prototype["postDraw"] = function ()
    {
        var cells, cx, cy, dfile, drow, top, used, y

        cells = this.state.cells
        top = this.state.s.view[1]
        ;[cx,cy] = this.state.mainCursor()
        used = 0
        for (y = top; y < _k_.min(this.drows.length,top + cells.rows); y++)
        {
            drow = this.drows[y]
            if (drow.kind !== 'file')
            {
                continue
            }
            dfile = this.fileView(used)
            dfile.fi = drow.fi
            dfile.set(this.root,drow.text,this.patch[drow.fi].status)
            dfile.layout(cells.x,cells.y + y - top,cells.cols,1)
            dfile.setCursorCol(((this.state.hasFocus && cy === y) ? cx : null))
            dfile.show()
            dfile.draw()
            used += 1
        }
        var list = _k_.list(this.files.slice(used))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            dfile = list[_a_]
            dfile.hide()
        }
    }

    gamma.prototype["layout"] = function (x, y, w, h)
    {
        this.rect = [x,y,w,h]
        return this.rect
    }

    gamma.prototype["onMouse"] = function (event)
    {
        var dfile, pointer, ret

        if (event.type === 'move')
        {
            pointer = this.pointerForEvent(event)
            if (pointer)
            {
                post.emit('pointer',pointer)
            }
        }
        var list = _k_.list(this.files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            dfile = list[_a_]
            if (dfile.hidden())
            {
                continue
            }
            ret = dfile.onMouse(event)
            if ((ret != null ? ret.redraw : undefined))
            {
                return ret
            }
        }
    }

    gamma.prototype["pointerForEvent"] = function (event)
    {
        var col, dfile, h, row, w, x, y

        var list = _k_.list(this.files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            dfile = list[_a_]
            if (dfile.hidden())
            {
                continue
            }
            if (dfile.crumbs.cells.isInsideEvent(event) || dfile.bubble.cells.isInsideEvent(event))
            {
                return 'pointer'
            }
        }
        if (this.state.cells.isInsideEvent(event))
        {
            return 'text'
        }
        if (!this.rect)
        {
            return
        }
        ;[x,y,w,h] = this.rect
        ;[col,row] = event.cell
        if ((x <= col && col < x + w) && (y <= row && row < y + h))
        {
            return 'vertical-text'
        }
    }

    gamma.prototype["handleKey"] = function (key, event)
    {
        var drow, part, x, y

        switch (key)
        {
            case 'cmd+return':
            case 'ctrl+return':
                [x,y] = this.state.mainCursor()
                drow = this.drows[y]
                if ((drow != null ? drow.kind : undefined) === 'file')
                {
                    part = differfile.partAtCol(drow.text,x)
                    if (part)
                    {
                        this.activate(((part.file ? 'file' : 'dir')),differfile.pathOfPart(this.root,drow.text,part),drow.fi)
                        return true
                    }
                }
                break
            case 'alt+,':
                return this.jumpToFileRow(-1)

            case 'alt+.':
                return this.jumpToFileRow(1)

            case 'alt+up':
                return this.jumpToGhunkRow(-1)

            case 'alt+down':
                return this.jumpToGhunkRow(1)

        }

        return 'unhandled'
    }

    gamma.prototype["jumpToFileRow"] = function (dir)
    {
        var y

        y = belt.drowIndexOfKind(this.drows,this.state.mainCursor()[1],dir,'file')
        if (!(y != null))
        {
            return true
        }
        this.state.setCursors([[differfile.bubbleCol(this.drows[y].text),y]])
        this.state.setView([this.state.s.view[0],y],0)
        return true
    }

    gamma.prototype["jumpToGhunkRow"] = function (dir)
    {
        var top, y

        y = belt.drowIndexOfKind(this.drows,this.state.mainCursor()[1],dir,'ghunk')
        if (!(y != null))
        {
            return true
        }
        this.state.setCursors([[0,y]])
        top = ((this.drows[y - 1] != null ? this.drows[y - 1].kind : undefined) === 'file' ? y - 1 : y)
        this.state.setView([this.state.s.view[0],top],0)
        return true
    }

    gamma.prototype["activate"] = function (action, path, fi)
    {
        var newPath

        switch (action)
        {
            case 'dir':
                post.emit('dircol.show')
                return post.emit('dircol.reveal',path)

            case 'file':
                newPath = (this.patch[fi] != null ? this.patch[fi].newPath : undefined)
                if ((newPath != null))
                {
                    return post.emit('file.open',slash.path(this.root,newPath),0,0)
                }
                break
        }

    }

    gamma.prototype["dissForRows"] = function (drows, patch, side, sources)
    {
        var blocks, diss, drow, fi, fpatch, full, hl, i, index, refs, rest, upto, which, y, ys, _155_36_, _177_28_, _188_37_

        diss = drows.map(function (r)
        {
            return []
        })
        blocks = {}
        var list = _k_.list(drows)
        for (y = 0; y < list.length; y++)
        {
            drow = list[y]
            switch (drow.kind)
            {
                case 'file':
                case 'ghunk':
                    diss[y] = [{start:0,length:kseg.segl(drow.text).length,clss:`diff ${drow.kind}`}]
                    break
                case 'ctx':
                case 'del':
                case 'add':
                    blocks[drow.fi] = ((_155_36_=blocks[drow.fi]) != null ? _155_36_ : [])
                    blocks[drow.fi].push(y)
                    break
            }

        }
        for (fi in blocks)
        {
            ys = blocks[fi]
            fpatch = patch[fi]
            full = {}
            rest = []
            refs = []
            upto = {old:-1,new:-1}
            var list1 = _k_.list(ys)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                y = list1[_b_]
                drow = drows[y]
                which = ((function ()
                {
                    switch (drow.kind)
                    {
                        case 'del':
                            return 'old'

                        case 'add':
                            return 'new'

                        default:
                            return side
                    }

                }).bind(this))()
                index = fpatch.ghunks[drow.gi].dlines[drow.di][which]
                upto[which] = _k_.max(upto[which],index)
                refs.push([y,which,index])
            }
            var list2 = _k_.list(refs)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                y = list2[_c_][0]
                which = list2[_c_][1]
                index = list2[_c_][2]
                full[which] = ((_177_28_=full[which]) != null ? _177_28_ : this.dissForSource((sources != null ? sources[fi] != null ? sources[fi][which] : undefined : undefined),this.pathOfSide(fpatch,which),upto[which]))
                if (((full[which] != null ? full[which][index] : undefined) != null))
                {
                    diss[y] = full[which][index]
                }
                else
                {
                    rest.push(y)
                }
            }
            if (_k_.empty(rest))
            {
                continue
            }
            hl = this.highlighter(this.pathOfSide(fpatch,side))
            hl.setLines(rest.map(function (y)
            {
                return drows[y].text
            }))
            var list3 = _k_.list(rest)
            for (i = 0; i < list3.length; i++)
            {
                y = list3[i]
                diss[y] = ((_188_37_=hl.diss[i]) != null ? _188_37_ : [])
            }
        }
        return diss
    }

    gamma.prototype["pathOfSide"] = function (fpatch, side)
    {
        var _193_25_, _194_23_

        if (side === 'old')
        {
            return ((_193_25_=fpatch.oldPath) != null ? _193_25_ : fpatch.newPath)
        }
        return ((_194_23_=fpatch.newPath) != null ? _194_23_ : fpatch.oldPath)
    }

    gamma.prototype["highlighter"] = function (path)
    {
        var hl

        hl = new syntax('gamma')
        hl.setExt(slash.ext(path))
        return hl
    }

    gamma.prototype["dissForSource"] = function (text, path, upto)
    {
        var hl

        if (!(_k_.isStr(text)))
        {
            return false
        }
        hl = this.highlighter(path)
        hl.setLines(belt.linesForText(text).slice(0, typeof upto === 'number' ? upto+1 : Infinity))
        return hl.diss
    }

    gamma.prototype["rowBg"] = function (y)
    {
        var drow

        drow = this.drows[y]
        if (!(drow != null))
        {
            return
        }
        switch (drow.kind)
        {
            case 'add':
            case 'del':
                return theme.diff[(drow.emph ? `${drow.kind} couple` : drow.kind)]

            case 'fill':
            case 'ghunk':
                return theme.diff[drow.kind]

            case 'file':
                return theme.diff['divider bg']

        }

    }

    gamma.prototype["bgSpans"] = function (y)
    {
        var bg, drow

        drow = this.drows[y]
        if (!(drow != null ? drow.emph : undefined))
        {
            return []
        }
        bg = theme.diff[`${drow.kind} emph`]
        return drow.emph.map(function (xspan)
        {
            return [xspan[0],xspan[1],bg]
        })
    }

    gamma.prototype["lineno"] = function (y)
    {
        var drow

        drow = this.drows[y]
        if (!(drow != null))
        {
            return undefined
        }
        return drow.num
    }

    return gamma
})()

export default gamma;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2FtbWEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9nYW1tYS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQU07SUFBSzs7T0FDWCxhQUFYOztPQUNXLFdBQWY7O09BQ2UsWUFBWjs7T0FDWSxpQkFBTjs7O0FBRWYsU0FBRDs7YUFFSSxPQUFJOztRQUFEOzs7UUFFQyxLQUFDLE9BQVE7UUFDVCxLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDOzs7cUJBRUw7O1FBRUksS0FBQyxNQUFNLFdBQVc7ZUFDbEIsS0FBQyxNQUFNLE9BQU8sU0FBUyxLQUFDOzs7cUJBRTVCOzs7O1FBRUksS0FBQyxNQUFNLE9BQU8sU0FBUztRQUN2QixLQUFDLE1BQU0sV0FBVztRQUNsQixLQUFDO1FBQ0QsS0FBQzs0QkFDdUIsS0FBQzs7O1lBQVQ7WUFBaEIsS0FBSzs7OztxQkFFVCxxQkFBUTs7ZUFBSyxLQUFDLEtBQUs7OztxQkFFbkIsc0JBQVMsT0FBTyxPQUFPLE1BQUssU0FBUzs7UUFBdEI7UUFBTztRQUFjOzs7O1FBRWhDLEtBQUMsUUFBUTtRQUNULEtBQUMsT0FBUSxLQUFDLFlBQVksTUFBTSxLQUFDLE1BQU0sS0FBQyxLQUFLO1FBRXpDLFFBQVEsTUFBTSxjQUFLOztvQkFBTSxFQUFFLFNBQVEsU0FBUyxXQUFXLFlBQVksRUFBRSxRQUFRLEVBQUU7O3NCQUN6RDs7WUFBdEIsU0FBUzs7ZUFDVCxLQUFDLE1BQU0sVUFBVTs7O3FCQUVyQix1QkFBVTs7OzthQUVDLEtBQUMsTUFBTTs7WUFDVixZQUFZLFdBQVcsS0FBQyxNQUFNLE1BQU0sVUFBVSxLQUFDLE1BQU0sYUFBYTtZQUNsRSxNQUFNLEdBQUcsb0JBQVUsUUFBTzs7dUJBQVMsS0FBQyxTQUFTLE9BQU8sS0FBSyxNQUFNOztZQUMvRCxLQUFDLE1BQU0sU0FBUzs7ZUFDcEIsS0FBQyxNQUFNOzs7cUJBRVg7Ozs7UUFFSSxRQUFRLEtBQUMsTUFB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
