var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }}

var syntax, UNIKEY

import kseg from "../../kxk/kseg.js"

import kulur from "../../kolor/kulur.js"

import theme from "../theme/theme.js"

UNIKEY = new RegExp(`^text unicode (${Object.keys(kulur.UNICODE).join('|')})\\b`)

function toIndices (segl, dss)
{
    var c, ds, e, end, i, idx, s, seg, _18_28_, _19_26_

    idx = []
    var list = _k_.list(segl)
    for (i = 0; i < list.length; i++)
    {
        seg = list[i]
        for (c = 0; c < kseg.segWidth(seg); c++)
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
        s = ((_18_28_=idx[ds.start]) != null ? _18_28_ : segl.length)
        e = (((_19_26_=idx[end - 1]) != null ? _19_26_ : segl.length - 1)) + 1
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
        var _57_35_

        return ((_57_35_=(typeof this.extOfLine === "function" ? this.extOfLine(li) : undefined)) != null ? _57_35_ : this.ext)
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
                var _67_52_

                return ((_67_52_=this.spans(y)) != null ? _67_52_ : [])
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
        var dss, _112_44_

        if (this.spans)
        {
            this.diss.push(((_112_44_=this.spans(this.diss.length)) != null ? _112_44_ : []))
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
        var classes, diss, dss, x, _138_20_

        diss = this.diss[y]
        if (!diss)
        {
            return []
        }
        this.classCache = ((_138_20_=this.classCache) != null ? _138_20_ : new WeakMap)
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
        var dss, pclss, _154_28_

        pclss = [clss,"text " + clss,"punct " + clss,"comment " + clss]
        var list = ((_154_28_=this.diss[y]) != null ? _154_28_ : [])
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
        var dss, _160_28_

        var list = ((_160_28_=this.diss[y]) != null ? _160_28_ : [])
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
        var fg, _174_32_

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
        return ((_174_32_=syntax.themeColor(clss)) != null ? _174_32_ : [255,0,0])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3ludGF4LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL3N5bnRheC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2tCLFdBQVI7O09BQ1EsWUFBUjs7T0FDUSxZQUFYOztBQUVQLGFBQWEseUJBQXlCLE9BQU8sS0FBSyxNQUFNLFNBQVMsS0FBSzs7U0FFdEUsV0FBWSxNQUFLOzs7O0lBRWI7d0JBQ2E7U0FBTDs7UUFBSjthQUNJLElBQUssT0FBSSxLQUFLLFNBQVM7O1lBQ3ZCLElBQUksS0FBSzs7O1FBQ1IsSUFBSSxXQUFVLEtBQUs7O2VBQTFCOzt5QkFFUTs7O1FBQU47UUFDQSxNQUFNLEdBQUcsUUFBUSxHQUFHO1FBQ3BCLGNBQU0sSUFBSSxHQUFHLDRCQUFTLEtBQUs7UUFDM0IsZUFBTyxJQUFJLE1BQUksd0JBQUssS0FBSyxTQUFPLE1BQUs7UUFDckMsR0FBRyxRQUFTO1FBQ1osR0FBRyxTQUFTLElBQUk7O1dBQ3BCOzs7QUFFSCxVQUFEOzthQUNJLFFBQUk7O1FBQUQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFQyxLQUFDLE1BQU87UUFDUixLQUFDOzs7c0JBVUw7O1FBRUksS0FBQztlQUNELEtBQUMsZUFBZTs7O3NCQVFwQixxQkFBUzs7UUFBRDs7UUFDSixLQUFDLE9BQU87ZUFDUixLQUFDLGdCQUFnQjs7O3NCQUVyQix1QkFBVzs7UUFBRDs7O3NCQUVWLHlCQUFhOztRQUFEOzs7c0JBRVosc0JBQVM7Ozs7aUNBQU0sS0FBQywyQkFBRCxLQUFDLFVBQVcsc0NBQU0sS0FBQzs7O3NCQUVsQyx1QkFBVTs7ZUFBUyxLQUFDLFNBQVMsS0FBSyxNQUFNOzs7c0JBRXhDLHdCQUFZOztRQUFEOztlQUFXLEtBQUMsT0FBTzs7O3NCQUU5Qix1QkFBVTs7OztZQUVILEtBQUM7O1lBQ0EsS0FBQzttQkFDRCxLQUFDLE9BQU8sTUFBTSxlQUFLLE1BQUs7Ozs7aUNBQU0sS0FBQyxNQUFNOzs7OztnQkFFaEMsS0FBQyxjQUFjOzs7O1lBRXBCLEtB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
