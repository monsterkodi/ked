var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }}

var syntax, UNIKEY

import kseg from "../../kxk/kseg.js"

import kulur from "../../kolor/kulur.js"

import theme from "../theme/theme.js"

UNIKEY = new RegExp(`^text unicode (${Object.keys(kulur.UNICODE).join('|')})\\b`)

function toIndices (segl, dss)
{
    var c, ds, e, end, i, idx, s, seg, w, _19_28_, _20_26_

    idx = []
    var list = _k_.list(segl)
    for (i = 0; i < list.length; i++)
    {
        seg = list[i]
        w = (seg === '\t' ? kseg.tabWidth(idx.length) : kseg.segWidth(seg))
        for (c = 0; c < w; c++)
        {
            idx.push(i)
        }
    }
    if (idx.length === segl.length)
    {
        return dss
    }
    var list1 = _k_.list(dss)
    for (var _b_ = 0; _b_ < list1.length; _b_++)
    {
        ds = list1[_b_]
        end = ds.start + ds.length
        s = ((_19_28_=idx[ds.start]) != null ? _19_28_ : segl.length)
        e = (((_20_26_=idx[end - 1]) != null ? _20_26_ : segl.length - 1)) + 1
        ds.start = s
        ds.length = e - s
    }
    return dss
}

syntax = (function ()
{
    function syntax (name)
    {
        this.name = name
    
        this["scaleOfLine"] = this["scaleOfLine"].bind(this)
        this["getChar"] = this["getChar"].bind(this)
        this["getAnsiColor"] = this["getAnsiColor"].bind(this)
        this["getColor"] = this["getColor"].bind(this)
        this["hasClass"] = this["hasClass"].bind(this)
        this["hasPureClass"] = this["hasPureClass"].bind(this)
        this["getClasses"] = this["getClasses"].bind(this)
        this["getClass"] = this["getClass"].bind(this)
        this["appendSegls"] = this["appendSegls"].bind(this)
        this["addSegl"] = this["addSegl"].bind(this)
        this["pruneLineDiss"] = this["pruneLineDiss"].bind(this)
        this["partialUpdate"] = this["partialUpdate"].bind(this)
        this["setSegls"] = this["setSegls"].bind(this)
        this["setColors"] = this["setColors"].bind(this)
        this["setLines"] = this["setLines"].bind(this)
        this["lineExt"] = this["lineExt"].bind(this)
        this["setLineExt"] = this["setLineExt"].bind(this)
        this["setSpans"] = this["setSpans"].bind(this)
        this["setExt"] = this["setExt"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this.ext = 'txt'
        this.clear()
    }

    syntax.prototype["clear"] = function ()
    {
        this.diss = []
        return this.lineDiss = new Map()
    }

    syntax.prototype["setExt"] = function (ext)
    {
        this.ext = ext
    
        this.ansi = false
        return this.scaleOverride = null
    }

    syntax.prototype["setSpans"] = function (spans)
    {
        this.spans = spans
    }

    syntax.prototype["setLineExt"] = function (extOfLine)
    {
        this.extOfLine = extOfLine
    }

    syntax.prototype["lineExt"] = function (li)
    {
        var _58_35_

        return ((_58_35_=(typeof this.extOfLine === "function" ? this.extOfLine(li) : undefined)) != null ? _58_35_ : this.ext)
    }

    syntax.prototype["setLines"] = function (lines)
    {
        return this.setSegls(kseg.segls(lines))
    }

    syntax.prototype["setColors"] = function (colors)
    {
        this.colors = colors
    
        return this.ansi = true
    }

    syntax.prototype["setSegls"] = function (segls)
    {
        var idx, segl

        if (this.spans)
        {
            this.clear()
            return this.diss = segls.map((function (segs, y)
            {
                var _68_52_

                return ((_68_52_=this.spans(y)) != null ? _68_52_ : [])
            }).bind(this))
        }
        else
        {
            if (this.partialUpdate(segls))
            {
                return
            }
            this.clear()
            this.diss = kulur.dissect(segls,this.ext)
            var list = _k_.list(segls)
            for (idx = 0; idx < list.length; idx++)
            {
                segl = list[idx]
                toIndices(segl,this.diss[idx])
                this.lineDiss.set(segl,this.diss[idx])
            }
        }
    }

    syntax.prototype["partialUpdate"] = function (segls)
    {
        var diss, dss, idx, segl

        if (this.lineDiss.size === 0)
        {
            return
        }
        diss = []
        var list = _k_.list(segls)
        for (idx = 0; idx < list.length; idx++)
        {
            segl = list[idx]
            dss = this.lineDiss.get(segl)
            if (!(dss != null))
            {
                dss = toIndices(segl,kulur.dissect([segl],this.ext)[0])
                this.lineDiss.set(segl,dss)
                if (this.lineDiss.size > 2 * segls.length + 100)
                {
                    this.pruneLineDiss(segls)
                }
            }
            diss.push(dss)
        }
        return this.diss = diss
    }

    syntax.prototype["pruneLineDiss"] = function (segls)
    {
        var dss, idx, keep, line

        keep = new Map()
        var list = _k_.list(segls)
        for (idx = 0; idx < list.length; idx++)
        {
            line = list[idx]
            dss = this.lineDiss.get(line)
            if ((dss != null))
            {
                keep.set(line,dss)
            }
        }
        return this.lineDiss = keep
    }

    syntax.prototype["addSegl"] = function (segl, ext)
    {
        var dss, _113_44_

        if (this.spans)
        {
            this.diss.push(((_113_44_=this.spans(this.diss.length)) != null ? _113_44_ : []))
            return
        }
        dss = toIndices(segl,kulur.dissect([segl],ext)[0])
        this.diss = this.diss.concat([dss])
        return this.lineDiss.set(segl,dss)
    }

    syntax.prototype["appendSegls"] = function (segls, ext)
    {
        var segl

        var list = _k_.list(segls)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            segl = list[_a_]
            this.addSegl(segl,ext)
        }
    }

    syntax.prototype["getClass"] = function (x, y)
    {
        var dss

        var list = _k_.list(this.diss[y])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            dss = list[_a_]
            if ((dss.start <= x && x < dss.start + dss.length))
            {
                return dss.clss
            }
        }
        return 'text'
    }

    syntax.prototype["getClasses"] = function (y)
    {
        var classes, diss, dss, x, _139_20_

        diss = this.diss[y]
        if (!diss)
        {
            return []
        }
        this.classCache = ((_139_20_=this.classCache) != null ? _139_20_ : new WeakMap)
        classes = this.classCache.get(diss)
        if (classes)
        {
            return classes
        }
        classes = []
        var list = _k_.list(diss)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            dss = list[_a_]
            for (x = dss.start; x < dss.start + dss.length; x++)
            {
                classes[x] = dss.clss
            }
        }
        this.classCache.set(diss,classes)
        return classes
    }

    syntax.prototype["hasPureClass"] = function (y, clss)
    {
        var dss, pclss, _155_28_

        pclss = [clss,"text " + clss,"punct " + clss,"comment " + clss]
        var list = ((_155_28_=this.diss[y]) != null ? _155_28_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            dss = list[_a_]
            if (_k_.in(dss.clss,pclss))
            {
                return true
            }
        }
        return false
    }

    syntax.prototype["hasClass"] = function (y, clss)
    {
        var dss, _161_28_

        var list = ((_161_28_=this.diss[y]) != null ? _161_28_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            dss = list[_a_]
            if ((dss.clss != null ? dss.clss.split(' ').includes(clss) : undefined))
            {
                return true
            }
        }
        return false
    }

    syntax.prototype["getColor"] = function (x, y, clss)
    {
        var fg, _175_32_

        if (this.ansi && (fg = this.getAnsiColor(x,y)))
        {
            return fg
        }
        if (!(clss != null))
        {
            if (_k_.isNum(x))
            {
                clss = this.getClass(x,y)
            }
            else
            {
                clss = x
            }
        }
        return ((_175_32_=syntax.themeColor(clss)) != null ? _175_32_ : [255,0,0])
    }

    syntax["themeColor"] = function (clss)
    {
        var m

        if (theme.syntax[clss])
        {
            return theme.syntax[clss]
        }
        if (m = UNIKEY.exec(clss))
        {
            return theme.syntax['text unicode' + clss.slice(m[0].length)]
        }
    }

    syntax.prototype["getAnsiColor"] = function (x, y)
    {
        var clr

        var list = _k_.list((this.colors != null ? this.colors[y] : undefined))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            clr = list[_a_]
            if (clr.x <= x)
            {
                if ((clr.w != null))
                {
                    if (x < clr.x + clr.w)
                    {
                        return clr.fg
                    }
                }
                else
                {
                    return clr.fg
                }
            }
        }
        return null
    }

    syntax.prototype["getChar"] = function (x, y, char, clss)
    {
        clss = (clss != null ? clss : this.getClass(x,y))
        if (_k_.in('header',clss))
        {
            return '█'
        }
        return char
    }

    syntax.prototype["scaleOfLine"] = function (scales, scaling, li)
    {
        var clss, s, scale

        if (((this.scaleOverride != null ? this.scaleOverride[li] : undefined) != null))
        {
            return this.scaleOverride[li]
        }
        if (!scaling || _k_.empty(scales))
        {
            return 1
        }
        if (!(_k_.in(this.ext,Object.keys(scales))))
        {
            return 1
        }
        for (clss in scales[this.ext])
        {
            scale = scales[this.ext][clss]
            s = _k_.clamp(1,7,scale)
            if (s > 1 && this.hasPureClass(li,clss))
            {
                return s
            }
        }
        return 1
    }

    return syntax
})()

export default syntax;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3ludGF4LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL3N5bnRheC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2tCLFdBQVI7O09BQ1EsWUFBUjs7T0FDUSxZQUFYOztBQUVQLGFBQWEseUJBQXlCLE9BQU8sS0FBSyxNQUFNLFNBQVMsS0FBSzs7U0FFdEUsV0FBWSxNQUFLOzs7O0lBRWI7d0JBQ2E7U0FBTDs7UUFBSjtRQUNBLEtBQUksUUFBTyxPQUFPLEtBQUssU0FBUyxJQUFJLFVBQVUsS0FBSyxTQUFTO2FBQ3hELElBQUssT0FBSTs7WUFDVCxJQUFJLEtBQUs7OztRQUNSLElBQUksV0FBVSxLQUFLOztlQUExQjs7eUJBRVE7OztRQUFOO1FBQ0EsTUFBTSxHQUFHLFFBQVEsR0FBRztRQUNwQixjQUFNLElBQUksR0FBRyw0QkFBUyxLQUFLO1FBQzNCLGVBQU8sSUFBSSxNQUFJLHdCQUFLLEtBQUssU0FBTyxNQUFLO1FBQ3JDLEdBQUcsUUFBUztRQUNaLEdBQUcsU0FBUyxJQUFJOztXQUNwQjs7O0FBRUgsVUFBRDs7YUFDSSxRQUFJOztRQUFEOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsS0FBQyxNQUFPO1FBQ1IsS0FBQzs7O3NCQVVMOztRQUVJLEtBQUM7ZUFDRCxLQUFDLGVBQWU7OztzQkFRcEIscUJBQVM7O1FBQUQ7O1FBQ0osS0FBQyxPQUFPO2VBQ1IsS0FBQyxnQkFBZ0I7OztzQkFFckIsdUJBQVc7O1FBQUQ7OztzQkFFVix5QkFBYTs7UUFBRDs7O3NCQUVaLHNCQUFTOzs7O2lDQUFNLEtBQUMsMkJBQUQsS0FBQyxVQUFXLHNDQUFNLEtBQUM7OztzQkFFbEMsdUJBQVU7O2VBQVMsS0FBQyxTQUFTLEtBQUssTUFBTTs7O3NCQUV4Qyx3QkFBWTs7UUFBRDs7ZUFBVyxLQUFDLE9BQU87OztzQkFFOUIsdUJBQVU7Ozs7WUFFSCxLQUFDOztZQUNBLEtBQUM7bUJBQ0QsS0FBQyxPQUFPLE1BQU0sZUFBSyxNQUFLOzs7O2lDQUFNLEtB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
