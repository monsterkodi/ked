var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }}

var syntax

import kseg from "../../kxk/kseg.js"

import kulur from "../../kolor/kulur.js"

import theme from "../theme/theme.js"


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
        var _34_35_

        return ((_34_35_=(typeof this.extOfLine === "function" ? this.extOfLine(li) : undefined)) != null ? _34_35_ : this.ext)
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
                var _44_52_

                return ((_44_52_=this.spans(y)) != null ? _44_52_ : [])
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
                syntax.toIndices(segl,this.diss[idx])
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
                dss = syntax.toIndices(segl,kulur.dissect([segl],this.ext)[0])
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
        var dss, _89_44_

        if (this.spans)
        {
            this.diss.push(((_89_44_=this.spans(this.diss.length)) != null ? _89_44_ : []))
            return
        }
        dss = syntax.toIndices(segl,kulur.dissect([segl],ext)[0])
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
        var classes, diss, dss, x, _113_20_

        diss = this.diss[y]
        if (!diss)
        {
            return []
        }
        this.classCache = ((_113_20_=this.classCache) != null ? _113_20_ : new WeakMap)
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
        var dss, pclss, _126_28_

        pclss = [clss,"text " + clss,"punct " + clss,"comment " + clss]
        var list = ((_126_28_=this.diss[y]) != null ? _126_28_ : [])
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
        var dss, _132_28_

        var list = ((_132_28_=this.diss[y]) != null ? _132_28_ : [])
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
        var fg, _146_32_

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
        return ((_146_32_=syntax.themeColor(clss)) != null ? _146_32_ : [255,0,0])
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

    syntax["toIndices"] = function (segl, dss)
    {
        var c, ds, e, end, i, idx, s, seg, w, _188_32_, _189_30_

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
            s = ((_188_32_=idx[ds.start]) != null ? _188_32_ : segl.length)
            e = (((_189_30_=idx[end - 1]) != null ? _189_30_ : segl.length - 1)) + 1
            ds.start = s
            ds.length = e - s
        }
        return dss
    }

    syntax["UNIKEY"] = new RegExp(`^text unicode (${Object.keys(kulur.UNICODE).join('|')})\\b`)
    syntax["themeColor"] = function (clss)
    {
        var m

        if (theme.syntax[clss])
        {
            return theme.syntax[clss]
        }
        if (m = this.UNIKEY.exec(clss))
        {
            return theme.syntax['text unicode' + clss.slice(m[0].length)]
        }
    }

    return syntax
})()

export default syntax;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3ludGF4LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL3N5bnRheC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2tCLFdBQVI7O09BQ1EsWUFBUjs7T0FDUSxZQUFYOzs7QUFFTixVQUFEOzthQVNJLFFBQUk7O1FBQUQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFQyxLQUFDLE1BQU87UUFDUixLQUFDOzs7c0JBRUw7O1FBRUksS0FBQztlQUNELEtBQUMsZUFBZTs7O3NCQUVwQixxQkFBUzs7UUFBRDs7UUFFSixLQUFDLE9BQU87ZUFDUixLQUFDLGdCQUFnQjs7O3NCQUVyQix1QkFBVzs7UUFBRDs7O3NCQUVWLHlCQUFhOztRQUFEOzs7c0JBRVosc0JBQVM7Ozs7aUNBQU0sS0FBQywyQkFBRCxLQUFDLFVBQVcsc0NBQU0sS0FBQzs7O3NCQUVsQyx1QkFBVTs7ZUFBUyxLQUFDLFNBQVMsS0FBSyxNQUFNOzs7c0JBRXhDLHdCQUFZOztRQUFEOztlQUFXLEtBQUMsT0FBTzs7O3NCQUU5Qix1QkFBVTs7OztZQUVILEtBQUM7O1lBQ0EsS0FBQzttQkFDRCxLQUFDLE9BQU8sTUFBTSxlQUFLLE1BQUs7Ozs7aUNBQU0sS0FBQyxNQUFNOzs7OztnQkFFL0IsS0FBQyxjQUFjOzs7O1lBRXJCLEtBQUM7WUFFRCxLQUFDLE9BQU8sTUFBTSxRQUFRLE1BQU0sS0FBQztnQ0FFYjtpQkFBUDs7Z0JBQUw7Z0JBQ0EsT0FBTyxVQUFVLEtBQU0sS0FBQyxLQUFLO2dCQUM3QixLQUFDLFNBQVMsSUFBSSxLQUFLLEtBQUMsS0FBSzs7Ozs7c0JBRXJDLDRCQUFlOzs7O1lBRUwsS0FBQyxTQUFTLFNBQVE7Ozs7UUFFeEI7NEJBRWdCO2FBQVA7O1lBQUw7WUFFQSxNQUFNLEtBQUMsU0FBUyxJQUFJO2tCQUViOztnQkFDSCxNQUFNLE9BQU8sVUFBVSxLQUFLLE1BQU0sU0FBUyxNQUFNLEtBQUMsS0FBSztnQkFDdkQsS0FBQyxTQUFTLElBQUksS0FBSztvQkFFSyxLQUFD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
