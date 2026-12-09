var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var gamma

import kxk from "../../../kxk.js"
let slash = kxk.slash
let kseg = kxk.kseg

import syntax from "../../util/syntax.js"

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

    gamma.prototype["setRows"] = function (drows, patch, side)
    {
        var lines

        this.drows = drows
        this.diss = this.dissForRows(drows,patch,side)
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

    gamma.prototype["dissForRows"] = function (drows, patch, side)
    {
        var blocks, diss, drow, fi, fpatch, hl, i, path, y, ys, _47_36_, _53_38_, _55_38_, _60_37_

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
                    blocks[drow.fi] = ((_47_36_=blocks[drow.fi]) != null ? _47_36_ : [])
                    blocks[drow.fi].push(y)
                    break
            }

        }
        for (fi in blocks)
        {
            ys = blocks[fi]
            fpatch = patch[fi]
            if (side === 'old')
            {
                path = ((_53_38_=fpatch.oldPath) != null ? _53_38_ : fpatch.newPath)
            }
            else
            {
                path = ((_55_38_=fpatch.newPath) != null ? _55_38_ : fpatch.oldPath)
            }
            hl = new syntax('gamma')
            hl.setExt(slash.ext(path))
            hl.setLines(ys.map(function (y)
            {
                return drows[y].text
            }))
            var list1 = _k_.list(ys)
            for (i = 0; i < list1.length; i++)
            {
                y = list1[i]
                diss[y] = ((_60_37_=hl.diss[i]) != null ? _60_37_ : [])
            }
        }
        return diss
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2FtbWEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9nYW1tYS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQU07O09BQ04sYUFBUjs7T0FDUSxZQUFUOzs7QUFFVCxTQUFEOzthQUVJLE9BQUk7O1FBQUQ7OztRQUVDLEtBQUMsT0FBUTtRQUNULEtBQUM7UUFDRCxLQUFDOzs7cUJBRUw7O1FBRUksS0FBQyxNQUFNLFdBQVc7ZUFDbEIsS0FBQyxNQUFNLE9BQU8sU0FBUyxLQUFDOzs7cUJBRTVCOztRQUVJLEtBQUMsTUFBTSxPQUFPLFNBQVM7UUFDdkIsS0FBQyxNQUFNLFdBQVc7UUFDbEIsS0FBQztlQUNELEtBQUM7OztxQkFFTCxxQkFBUTs7ZUFBSyxLQUFDLEtBQUs7OztxQkFFbkIsc0JBQVMsT0FBTSxPQUFNOzs7O1FBRWpCLEtBQUMsUUFBUTtRQUNULEtBQUMsT0FBUSxLQUFDLFlBQVksTUFBTSxNQUFNO1FBRWxDLFFBQVEsTUFBTSxjQUFLOzttQkFBTSxFQUFFOztzQkFDTDs7WUFBdEIsU0FBUzs7ZUFDVCxLQUFDLE1BQU0sVUFBVTs7O3FCQUVyQiwwQkFBYSxPQUFNLE9BQU07Ozs7UUFFckIsT0FBUyxNQUFNLGNBQUs7Ozs7UUFDcEI7NEJBRWM7YUFBTDs7WUFBTDtvQkFDTyxLQUFLOztxQkFDUjtxQkFBTztvQkFDSCxLQUFLLE9BQU0sTUFBTSxFQUFFLE9BQU8sS0FBSyxLQUFLLEtBQUssTUFBTSxPQUFPLGFBQWEsS0FBSzs7cUJBQzVFO3FCQUFNO3FCQUFNO29CQUNSLE9BQU8sS0FBSyxnQkFBWixPQUFPLEtBQUs7b0JBQ1osT0FBTyxLQUFLLElBQUksS0FBSzs7Ozs7YUFFN0IsTUFBUzs7WUFBTixLQUFNO1lBQ1QsU0FBUyxNQUFNO2dCQUNaLFNBQVE7O2dCQUNQLGlCQUFPLE9BQU8sNkJBQVUsT0FBTzs7OztnQkFFL0IsaUJBQU8sT0FBTyw2QkFBVSxPQUFPOztZQUNuQyxTQUFTLE9BQU87WUFDaEIsR0FBRyxPQUFPLE1BQU0sSUFBSTtZQUNwQixHQUFHLFNBQVMsR0FBRyxjQUFLOzt1QkFBTSxNQUFNLEdBQUc7O2lDQUN4QjtpQkFBTDs7Z0JBQUY7Z0JBQ0EsS0FBSyxlQUFLLEdBQUcsS0FBSzs7O2VBQzFCOzs7cUJBRUosb0JBQU87Ozs7UUFFSCxPQUFPLEtBQUMsTUFBTTtjQUNMOzs7O2dCQUVGLEtBQUs7O2lCQUNSO2lCQUFNO3VCQUFvQixNQUFNLE1BQUssS0FBSyxVQUFVLEtBQUssZ0JBQWdCLEtBQUs7O2lCQUM5RTtpQkFBTztpQkFBTzt1QkFBWSxNQUFNLEtBQUssS0FBSzs7Ozs7O3FCQUVsRCxzQkFBUzs7OztRQUVMLE9BQU8sS0FBQyxNQUFNO2NBQ0YsZUFBQSxLQUFNOzs7O1FBRWxCLEtBQUssTUFBTSxRQUFRLEtBQUs7ZUFDeEIsS0FBSyxLQUFLLGNBQUs7O29CQUFXLE1BQU0sR0FBRyxNQUFNLEdBQUc7Ozs7cUJBRWhELHFCQUFROzs7O1FBRUosT0FBTyxLQUFDLE1BQU07Y0FDSzs7bUJBQWpCOztlQUNGLEtBQUs7OztXQTlFWjs7O2VBZ0ZNIn0=
