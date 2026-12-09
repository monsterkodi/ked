var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var gamma

import kxk from "../../../kxk.js"
let slash = kxk.slash
let kseg = kxk.kseg

import syntax from "../../util/syntax.js"

import belt from "../tool/belt.js"

import theme from "../../theme/theme.js"


gamma = (function ()
{
    function gamma (state)
    {
        this.state = state
    
        this["dissAt"] = this["dissAt"].bind(this)
        this.name = 'gamma'
        this.drows = []
        this.diss = []
    }

    gamma.prototype["start"] = function ()
    {
        this.state.readOnly = true
        return this.state.syntax.setSpans(this.dissAt)
    }

    gamma.prototype["stop"] = function ()
    {
        this.state.syntax.setSpans(null)
        this.state.readOnly = false
        this.drows = []
        return this.diss = []
    }

    gamma.prototype["dissAt"] = function (y)
    {
        return this.diss[y]
    }

    gamma.prototype["setRows"] = function (drows, patch, side, sources)
    {
        var lines

        this.drows = drows
        this.diss = this.dissForRows(drows,patch,side,sources)
        lines = drows.map(function (r)
        {
            return r.text
        })
        if (_k_.empty(lines))
        {
            lines = ['']
        }
        return this.state.loadLines(lines)
    }

    gamma.prototype["dissForRows"] = function (drows, patch, side, sources)
    {
        var blocks, diss, drow, fi, fpatch, full, hl, i, index, refs, rest, upto, which, y, ys, _48_36_, _70_28_, _81_37_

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
                    blocks[drow.fi] = ((_48_36_=blocks[drow.fi]) != null ? _48_36_ : [])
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
                full[which] = ((_70_28_=full[which]) != null ? _70_28_ : this.dissForSource((sources != null ? sources[fi] != null ? sources[fi][which] : undefined : undefined),this.pathOfSide(fpatch,which),upto[which]))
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
                diss[y] = ((_81_37_=hl.diss[i]) != null ? _81_37_ : [])
            }
        }
        return diss
    }

    gamma.prototype["pathOfSide"] = function (fpatch, side)
    {
        var _86_25_, _87_23_

        if (side === 'old')
        {
            return ((_86_25_=fpatch.oldPath) != null ? _86_25_ : fpatch.newPath)
        }
        return ((_87_23_=fpatch.newPath) != null ? _87_23_ : fpatch.oldPath)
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
            case 'file':
            case 'ghunk':
                return theme.diff[drow.kind]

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2FtbWEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9nYW1tYS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQU07O09BQ04sYUFBUjs7T0FDUSxXQUFaOztPQUNZLFlBQVQ7OztBQUVULFNBQUQ7O2FBRUksT0FBSTs7UUFBRDs7O1FBRUMsS0FBQyxPQUFRO1FBQ1QsS0FBQztRQUNELEtBQUM7OztxQkFFTDs7UUFFSSxLQUFDLE1BQU0sV0FBVztlQUNsQixLQUFDLE1BQU0sT0FBTyxTQUFTLEtBQUM7OztxQkFFNUI7O1FBRUksS0FBQyxNQUFNLE9BQU8sU0FBUztRQUN2QixLQUFDLE1BQU0sV0FBVztRQUNsQixLQUFDO2VBQ0QsS0FBQzs7O3FCQUVMLHFCQUFROztlQUFLLEtBQUMsS0FBSzs7O3FCQUVuQixzQkFBUyxPQUFNLE9BQU0sTUFBSzs7OztRQUV0QixLQUFDLFFBQVE7UUFDVCxLQUFDLE9BQVEsS0FBQyxZQUFZLE1BQU0sTUFBTSxLQUFLO1FBRXZDLFFBQVEsTUFBTSxjQUFLOzttQkFBTSxFQUFFOztzQkFDTDs7WUFBdEIsU0FBUzs7ZUFDVCxLQUFDLE1BQU0sVUFBVTs7O3FCQUVyQiwwQkFBYSxPQUFNLE9BQU0sTUFBSzs7OztRQUUxQixPQUFTLE1BQU0sY0FBSzs7OztRQUNwQjs0QkFFYzthQUFMOztZQUFMO29CQUNPLEtBQUs7O3FCQUNSO3FCQUFPO29CQUNILEtBQUssT0FBTSxNQUFNLEVBQUUsT0FBTyxLQUFLLEtBQUssS0FBSyxNQUFNLE9BQU8sYUFBYSxLQUFLOztxQkFDNUU7cUJBQU07cUJBQU07b0JBQ1IsT0FBTyxLQUFLLGdCQUFaLE9BQU8sS0FBSztvQkFDWixPQUFPLEtBQUssSUFBSSxLQUFLOzs7OzthQUU3QixNQUFTOztZQUFOLEtBQU07WUFFVCxTQUFTLE1BQU07WUFDZjtZQUNBO1lBQ0E7WUFDQSxRQUFTLElBQUksR0FBRyxJQUFJO2lDQUVYOzs7Z0JBQUw7Z0JBQ0EsT0FBUSxNQUFNO2dCQUNkOzs0QkFBZSxLQUFLOzs2QkFDaEI7bUNBQVE7OzZCQUNSO21DQUFROzs7bUNBQ0E7Ozs7Z0JBQ1osUUFBUSxPQUFPLE9BQU8sS0FBSyxJQUFJLE9BQU8sS0FBSyxJQUFJO2dCQUMvQyxLQUFLLGlCQUFhLEtBQUssT0FBTztnQkFDOUIsS0FBSyxNQUFNLEVBQUUsTUFBTTs7aUNBRUE7OztnQkFBbEI7Z0JBQUU7Z0JBQU07Z0JBQ1QsS0FBSyxtQkFBTCxLQUFLLDRCQUFVLEtBQUMsZUFBYyxrQkFBQSxRQUFTLGNBQVQsUUFBUyxJQUFLLGdDQUFPLEtBQUMsV0FBVyxPQUFPLE9BQU8sS0FBSztzQkFDL0UsS0FBSyxpQkFBTCxLQUFLLE9BQVE7O29CQUNaLEtBQUssS0FBSyxLQUFLLE9BQU87Ozs7b0JBRXRCLEtBQUssS0FBSzs7OzBCQUVBOztnQkFBbEI7O1lBRUEsS0FBSyxLQUFDLFlBQVksS0FBQyxXQUFXLE9BQU87WUFDckMsR0FBRyxTQUFTLEtBQUssY0FBSzs7dUJBQU0sTUFBTSxHQUFHOztpQ0FDMUI7aUJBQUw7O2dCQUFGO2dCQUNBLEtBQUssZUFBSyxHQUFHLEtBQUs7OztlQUMxQjs7O3FCQUVKLHlCQUFZLFFBQU87Ozs7WUFFc0IsU0FBUTs7NkJBQTNDLE9BQU8sNkJBQVUsT0FBTzs7eUJBQzFCLE9BQU8sNkJBQVUsT0FBTzs7O3FCQUU1QiwwQkFBYTs7OztRQUVULFNBQVMsT0FBTztRQUNoQixHQUFHLE9BQU8sTUFBTSxJQUFJO2VBQ3BCOzs7cUJBRUosNEJBQWUsTUFBSyxNQUFLOzs7O2NBRUUsVUFBUjs7bUJBQWI7O1FBRUYsS0FBSyxLQUFDLFlBQVk7UUFDbEIsR0FBRyxTQUFTLEtBQUssYUFBYSxzQkFBUSxvQkFBQTtlQUN0QyxHQUFHOzs7cUJBRVAsb0JBQU87Ozs7UUFFSCxPQUFPLEtBQUMsTUFBTTtjQUNMOzs7O2dCQUVGLEtBQUs7O2lCQUNSO2lCQUFNO3VCQUFvQixNQUFNLE1BQUssS0FBSyxVQUFVLEtBQUssZ0JBQWdCLEtBQUs7O2lCQUM5RTtpQkFBTztpQkFBTzt1QkFBWSxNQUFNLEtBQUssS0FBSzs7Ozs7O3FCQUVsRCxzQkFBUzs7OztRQUVMLE9BQU8sS0FBQyxNQUFNO2NBQ0YsZUFBQSxLQUFNOzs7O1FBRWxCLEtBQUssTUFBTSxRQUFRLEtBQUs7ZUFDeEIsS0FBSyxLQUFLLGNBQUs7O29CQUFXLE1BQU0sR0FBRyxNQUFNLEdBQUc7Ozs7cUJBRWhELHFCQUFROzs7O1FBRUosT0FBTyxLQUFDLE1BQU07Y0FDSzs7bUJBQWpCOztlQUNGLEtBQUs7OztXQXJIWjs7O2VBdUhNIn0=
