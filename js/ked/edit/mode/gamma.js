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

    gamma.prototype["onMouse"] = function (event)
    {
        var dfile, ret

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
        var blocks, diss, drow, fi, fpatch, full, hl, i, index, refs, rest, upto, which, y, ys, _133_36_, _155_28_, _166_37_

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
                    blocks[drow.fi] = ((_133_36_=blocks[drow.fi]) != null ? _133_36_ : [])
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
                full[which] = ((_155_28_=full[which]) != null ? _155_28_ : this.dissForSource((sources != null ? sources[fi] != null ? sources[fi][which] : undefined : undefined),this.pathOfSide(fpatch,which),upto[which]))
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
                diss[y] = ((_166_37_=hl.diss[i]) != null ? _166_37_ : [])
            }
        }
        return diss
    }

    gamma.prototype["pathOfSide"] = function (fpatch, side)
    {
        var _171_25_, _172_23_

        if (side === 'old')
        {
            return ((_171_25_=fpatch.oldPath) != null ? _171_25_ : fpatch.newPath)
        }
        return ((_172_23_=fpatch.newPath) != null ? _172_23_ : fpatch.oldPath)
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
