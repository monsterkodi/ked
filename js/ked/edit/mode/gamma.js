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

    gamma.prototype["mouseItems"] = function ()
    {
        return this.files.filter(function (dfile)
        {
            return dfile.visible()
        })
    }

    gamma.prototype["handleKey"] = function (key, event)
    {
        switch (key)
        {
            case 'cmd+return':
            case 'ctrl+return':
            case 'return':
                return this.jumpTo()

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

    gamma.prototype["jumpTo"] = function ()
    {
        var drow, part, x, y

        ;[x,y] = this.state.mainCursor()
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
        return this.jumpToFile()
    }

    gamma.prototype["jumpToFile"] = function ()
    {
        return this.delta.jumpToFile()
    }

    gamma.prototype["cursorsSet"] = function ()
    {
        return this.delta.followCursor(this.delta.state,this.state)
    }

    gamma.prototype["viewChanged"] = function ()
    {
        return this.delta.followView(this.delta.state,this.state)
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
        var blocks, diss, drow, fi, fpatch, full, hl, i, index, refs, rest, upto, which, y, ys, _148_36_, _170_28_, _181_37_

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
                    blocks[drow.fi] = ((_148_36_=blocks[drow.fi]) != null ? _148_36_ : [])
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
                full[which] = ((_170_28_=full[which]) != null ? _170_28_ : this.dissForSource((sources != null ? sources[fi] != null ? sources[fi][which] : undefined : undefined),this.pathOfSide(fpatch,which),upto[which]))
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
                diss[y] = ((_181_37_=hl.diss[i]) != null ? _181_37_ : [])
            }
        }
        return diss
    }

    gamma.prototype["pathOfSide"] = function (fpatch, side)
    {
        var _186_25_, _187_23_

        if (side === 'old')
        {
            return ((_186_25_=fpatch.oldPath) != null ? _186_25_ : fpatch.newPath)
        }
        return ((_187_23_=fpatch.newPath) != null ? _187_23_ : fpatch.oldPath)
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

    gamma.prototype["gutterBg"] = function (y)
    {
        if ((this.drows[y] != null ? this.drows[y].kind : undefined) === 'ghunk')
        {
            return theme.diff['ghunk gutter']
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2FtbWEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9nYW1tYS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQU07SUFBSzs7T0FDWCxhQUFYOztPQUNXLFdBQWY7O09BQ2UsWUFBWjs7T0FDWSxpQkFBTjs7O0FBRWYsU0FBRDs7YUFhSSxPQUFJOztRQUFEOzs7UUFFQyxLQUFDLE9BQVE7UUFDVCxLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDOzs7cUJBRUw7O1FBRUksS0FBQyxNQUFNLFdBQVc7ZUFDbEIsS0FBQyxNQUFNLE9BQU8sU0FBUyxLQUFDOzs7cUJBRTVCOzs7O1FBRUksS0FBQyxNQUFNLE9BQU8sU0FBUztRQUN2QixLQUFDLE1BQU0sV0FBVztRQUNsQixLQUFDO1FBQ0QsS0FBQzs0QkFDdUIsS0FBQzs7O1lBQVQ7WUFBaEIsS0FBSzs7OztxQkFFVCxxQkFBUTs7ZUFBSyxLQUFDLEtBQUs7OztxQkFFbkIsc0JBQVMsT0FBTyxPQUFPLE1BQUssU0FBUzs7UUFBdEI7UUFBTztRQUFjOzs7O1FBRWhDLEtBQUMsUUFBUTtRQUNULEtBQUMsT0FBUSxLQUFDLFlBQVksTUFBTSxLQUFDLE1BQU0sS0FBQyxLQUFLO1FBRXpDLFFBQVEsTUFBTSxjQUFLOztvQkFBTSxFQUFFLFNBQVEsU0FBUyxXQUFXLFlBQVksRUFBRSxRQUFRLEVBQUU7O3NCQUN6RDs7WUFBdEIsU0FBUzs7ZUFDVCxLQUFDLE1BQU0sVUFBVTs7O3FCQUVyQix1QkFBVTs7OzthQUVDLEtBQUMsTUFBTTs7WUFDVixZQUFZLFdBQVcsS0FBQyxNQUFNLE1BQU0sVUFBVSxLQUFDLE1BQU0sYUFBYTtZQUNsRSxNQUFNLEdBQUcsb0JBQVUsUUFBTzs7dUJBQVMsS0FBQyxTQUFTLE9BQU8sS0FBSyxNQUFNOztZQUMvRCxLQUFDLE1BQU0sU0FBUzs7ZUFDcEIsS0FBQyxNQUFNOzs7cUJBRVg7Ozs7UUFFSSxRQUFRLEtBQUMsTUFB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
