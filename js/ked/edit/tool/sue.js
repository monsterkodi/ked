var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var addFlags, BG_COLOR, CLOSE, collect, DIGIT, digits, escape, FG_BG_COLOR, FG_COLOR, fromString, hex4, HI, IMAGE, insertionIndex, isMark, isTag, LEN, LINE_SCALE, LO, MAGIC, MAX, payloadTotal, plainOf, SCALE, splitTags, STYLE, sue, TAG, tagOf, textOf, WRAP

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import colorspans from "./colorspans.js"


addFlags = function (have, add)
{
    var ch

    have = (have != null ? have : '')
    add = (add != null ? add : '')
    var list = _k_.list(Array.from(add))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        ch = list[_a_]
        if (!have.includes(ch))
        {
            have += ch
        }
    }
    return have
}
FG_COLOR = 31
BG_COLOR = 32
FG_BG_COLOR = 33
STYLE = 34
LINE_SCALE = 40
SCALE = 41
WRAP = 42
IMAGE = 50
CLOSE = 99

isMark = function (value)
{
    return _k_.in(value[0],[LINE_SCALE,SCALE,WRAP,CLOSE])
}
TAG = 0xE0000
MAGIC = 0x21
DIGIT = 0x30
LO = 0xE0021
HI = 0xE007E
LEN = 4
MAX = 9999

isTag = function (ch)
{
    var cp

    cp = ch.codePointAt(0)
    return LO <= cp && cp <= HI
}

tagOf = function (ch)
{
    return String.fromCodePoint(TAG + ch.codePointAt(0))
}

plainOf = function (ch)
{
    return String.fromCodePoint(ch.codePointAt(0) - TAG)
}

textOf = function (symbols)
{
    var ch, out

    out = ''
    var list = _k_.list(Array.from(symbols))
    for (var _b_ = 0; _b_ < list.length; _b_++)
    {
        ch = list[_b_]
        out += plainOf(ch)
    }
    return out
}

fromString = function (text)
{
    var ch, out

    out = ''
    var list = _k_.list(Array.from(text))
    for (var _c_ = 0; _c_ < list.length; _c_++)
    {
        ch = list[_c_]
        out += tagOf(ch)
    }
    return out
}

hex4 = function (n)
{
    var s

    s = n.toString(16)
    while (s.length < 4)
    {
        s = '0' + s
    }
    return s
}

escape = function (body)
{
    var c, i, out

    out = ''
    for (i = 0; i < body.length; i++)
    {
        c = body.charCodeAt(i)
        if (c > 0x20 && c < 0x7F)
        {
            out += body[i]
        }
        else
        {
            out += '\\u' + hex4(c)
        }
    }
    return out
}

digits = function (n)
{
    var k, out

    n = _k_.clamp(0,MAX,n)
    out = ''
    for (k = 0; k < LEN; k++)
    {
        out = String.fromCharCode(DIGIT + n % 10) + out
        n = Math.floor(n / 10)
    }
    return out
}

payloadTotal = function (arr, i)
{
    var d, k, n

    if (i + 1 + LEN > arr.length)
    {
        return 0
    }
    if (arr[i].codePointAt(0) - TAG !== MAGIC)
    {
        return 0
    }
    n = 0
    for (k = 1; k <= LEN; k++)
    {
        d = arr[i + k].codePointAt(0) - TAG - DIGIT
        if (d < 0 || d > 9)
        {
            return 0
        }
        n = n * 10 + d
    }
    return 1 + LEN + n
}

splitTags = function (seg)
{
    var cps, i

    cps = Array.from(seg)
    i = cps.length
    while (i > 0 && isTag(cps[i - 1]))
    {
        i -= 1
    }
    return [cps.slice(0, typeof i === 'number' ? i : -1).join(''),cps.slice(i, typeof cps.length === 'number' ? cps.length : -1).join('')]
}

collect = function (pending, y, x, areas)
{
    var arr, body, i, total, value

    arr = Array.from(pending)
    i = 0
    while (i < arr.length)
    {
        total = payloadTotal(arr,i)
        if (total === 0)
        {
            i += 1
            continue
        }
        if (i + total > arr.length)
        {
            break
        }
        body = textOf(arr.slice(i + 1 + LEN, i + total))
        value = null
        try
        {
            value = JSON.parse(body)
        }
        catch (err)
        {
            value = null
        }
        if (value !== null)
        {
            areas.push({x:x,y:y,value:value})
        }
        i += total
    }
}

insertionIndex = function (oldLine, newLine)
{
    var newLen, oldLen, p, s

    oldLen = oldLine.length
    newLen = newLine.length
    if (newLen <= oldLen)
    {
        return -1
    }
    p = 0
    while (p < oldLen && oldLine[p] === newLine[p])
    {
        p += 1
    }
    s = 0
    while (s < oldLen - p && newLine[newLen - 1 - s] === oldLine[oldLen - 1 - s])
    {
        s += 1
    }
    if (oldLen - s !== p)
    {
        return -1
    }
    return p
}

sue = (function ()
{
    function sue ()
    {}

    sue["FG_COLOR"] = FG_COLOR
    sue["BG_COLOR"] = BG_COLOR
    sue["FG_BG_COLOR"] = FG_BG_COLOR
    sue["STYLE"] = STYLE
    sue["LINE_SCALE"] = LINE_SCALE
    sue["SCALE"] = SCALE
    sue["WRAP"] = WRAP
    sue["CLOSE"] = CLOSE
    sue["IMAGE"] = IMAGE
    sue["addFlags"] = function (have, add)
    {
        return addFlags(have,add)
    }

    sue["styleOfValues"] = function (values)
    {
        values = (values != null ? values : [])
        if (values.length > 1)
        {
            return [values[1],values[0]]
        }
        else
        {
            return [values[0],null]
        }
    }

    sue["styleFlagsAt"] = function (areas, lines, x, y)
    {
        var area, box, f, flags, u, ul

        flags = ''
        ul = null
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.value[0] !== STYLE)
            {
                continue
            }
            box = this.boxForAreaAndLines(area,lines)
            if (!(box != null))
            {
                continue
            }
            if (y < box.y || y >= box.y + box.h)
            {
                continue
            }
            if (x < box.x || x >= box.x + box.w)
            {
                continue
            }
            ;[f,u] = this.styleOfValues(box.values)
            flags = addFlags(flags,f)
            if ((u != null))
            {
                ul = u
            }
        }
        return [flags,ul]
    }

    sue["rangesWithToggledFlag"] = function (ranges, areas, lines, flag)
    {
        var add, area, flags, h, keep, next, rng, styles, ul, values, w

        styles = []
        keep = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.value[0] === STYLE)
            {
                styles.push(area)
            }
            else
            {
                keep.push(area)
            }
        }
        styles = this.rangesCutFromAreasInLines(ranges,styles,lines)
        add = []
        var list1 = _k_.list(ranges)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            rng = list1[_b_]
            ;[flags,ul] = this.styleFlagsAt(areas,lines,rng[0],rng[1])
            if (flags.includes(flag))
            {
                flags = flags.replace(flag,'')
            }
            else
            {
                flags += flag
            }
            if (_k_.empty(flags))
            {
                continue
            }
            w = _k_.max(1,(rng[2] - rng[0]))
            h = rng[3] - rng[1] + 1
            values = [flags]
            if ((ul != null))
            {
                values = [ul,flags]
            }
            add.push({x:rng[0],y:rng[1],value:[STYLE,w,h].concat(values)})
        }
        next = keep.concat(styles)
        return next.concat(add)
    }

    sue["runsForLine"] = function (areas, lines, y)
    {
        var area, code, data, mark, marks, open, runs, scale, width, _267_26_, _277_38_, _281_48_, _286_48_

        if (y < 0 || y >= lines.length)
        {
            return []
        }
        marks = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.y !== y)
            {
                continue
            }
            code = area.value[0]
            if (code !== SCALE && code !== CLOSE)
            {
                continue
            }
            marks.push(area)
        }
        if (_k_.empty(marks))
        {
            return []
        }
        marks.sort(function (a, b)
        {
            return a.x - b.x
        })
        width = (((_267_26_=lines[y]) != null ? _267_26_ : [])).length
        runs = []
        open = null
        var list1 = _k_.list(marks)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            mark = list1[_b_]
            if (mark.value[0] === SCALE)
            {
                if (!(open != null))
                {
                    open = mark
                }
                continue
            }
            data = this.dataOf(((_277_38_=mark.value) != null ? _277_38_ : []))
            if (!_k_.empty(data[0]) && data[0] !== SCALE)
            {
                continue
            }
            if (!(open != null))
            {
                continue
            }
            scale = _k_.clamp(1,7,parseInt(((_281_48_=open.value[3]) != null ? _281_48_ : 2)))
            if (mark.x > open.x && scale > 1)
            {
                runs.push([open.x,mark.x,scale])
            }
            open = null
        }
        if ((open != null))
        {
            scale = _k_.clamp(1,7,parseInt(((_286_48_=open.value[3]) != null ? _286_48_ : 2)))
            if (width > open.x && scale > 1)
            {
                runs.push([open.x,width,scale])
            }
        }
        return runs
    }

    sue["cellPositionsForLine"] = function (lines, y, runs)
    {
        var cell, cells, cw, gi, line, ri, scale, _293_25_

        line = ((_293_25_=lines[y]) != null ? _293_25_ : [])
        cells = [0]
        cell = 0
        scale = 1
        ri = 0
        for (gi = 0; gi < line.length; gi++)
        {
            if (ri < runs.length && gi === runs[ri][0])
            {
                scale = runs[ri][2]
            }
            cw = kseg.segWidth(line[gi])
            if (!(cw >= 1))
            {
                cw = 1
            }
            cell += cw * scale
            cells.push(cell)
            if (ri < runs.length && gi + 1 === runs[ri][1])
            {
                scale = 1
                ri += 1
            }
        }
        return cells
    }

    sue["dataOf"] = function (value)
    {
        return value.slice(3)
    }

    sue["sueAscii"] = function (symbols)
    {
        var ch, out

        out = ''
        var list = _k_.list(Array.from(symbols))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            if (isTag(ch))
            {
                out += plainOf(ch)
            }
            else
            {
                out += ch
            }
        }
        return out
    }

    sue["sueEncode"] = function (value)
    {
        var body

        body = escape(JSON.stringify(value))
        return fromString('!' + digits(body.length) + body)
    }

    sue["sueDecode"] = function (symbols)
    {
        var arr, total

        arr = Array.from(symbols)
        if (_k_.empty(arr))
        {
            return
        }
        total = payloadTotal(arr,0)
        if (total === 0 || total !== arr.length)
        {
            return
        }
        try
        {
            return JSON.parse(textOf(arr.slice(1 + LEN, typeof total === 'number' ? total : -1)))
        }
        catch (err)
        {
            return
        }
    }

    sue["adjust"] = function (areas, oldLines, newLines)
    {
        var adj, area, map, newLine, ny, oldLine, result, x, _352_39_, _353_35_

        if (_k_.empty(areas))
        {
            return areas
        }
        map = colorspans.lineMap(oldLines,newLines)
        result = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            ny = map[area.y]
            if (!!_k_.empty(ny) || ny < 0)
            {
                continue
            }
            oldLine = ((_352_39_=oldLines[area.y]) != null ? _352_39_ : [])
            newLine = ((_353_35_=newLines[ny]) != null ? _353_35_ : [])
            x = area.x
            if (!(_k_.eql(oldLine, newLine)))
            {
                if (area.value[0] === SCALE && insertionIndex(oldLine,newLine) === area.x)
                {
                    result.push({x:x,y:ny,value:area.value})
                    continue
                }
                adj = colorspans.adjustSegment([area.x,area.y,area.x + 1,area],oldLine,newLine)
                if (!(adj != null))
                {
                    continue
                }
                x = adj[0]
            }
            result.push({x:x,y:ny,value:area.value})
        }
        return result
    }

    sue["boxForAreaAndLines"] = function (area, lines)
    {
        var cols, h, line, open, value, w, _379_24_, _382_33_

        value = area.value
        if (!(_k_.isArr(value)))
        {
            return
        }
        if (value.length < 3)
        {
            return
        }
        if (!(_k_.isNum(value[1])))
        {
            return
        }
        if (isMark(value))
        {
            return
        }
        cols = value[1]
        h = ((_379_24_=value[2]) != null ? _379_24_ : 1)
        if (cols < 0)
        {
            line = ((_382_33_=lines[area.y]) != null ? _382_33_ : [])
            w = _k_.max(0,(line.length - area.x))
            open = true
        }
        else
        {
            w = cols
            open = false
        }
        return {x:area.x,y:area.y,w:w,h:h,values:this.dataOf(value),open:open}
    }

    sue["boxMinusRange"] = function (box, rng)
    {
        var mh, my1, my2, parts, rx1, rx2, ry1, ry2, x1, x2, y1, y2

        ;[rx1,ry1,rx2,ry2] = rng
        x1 = box.x
        x2 = box.x + box.w
        y1 = box.y
        y2 = box.y + box.h - 1
        if (rx2 <= x1 || rx1 >= x2 || ry2 < y1 || ry1 > y2)
        {
            return [box]
        }
        parts = []
        if (ry1 > y1)
        {
            parts.push({x:x1,y:y1,w:box.w,h:ry1 - y1,values:box.values,open:box.open})
        }
        if (ry2 < y2)
        {
            parts.push({x:x1,y:ry2 + 1,w:box.w,h:y2 - ry2,values:box.values,open:box.open})
        }
        my1 = _k_.max(y1,ry1)
        my2 = _k_.min(y2,ry2)
        if (my2 >= my1)
        {
            mh = my2 - my1 + 1
            if (rx1 > x1)
            {
                parts.push({x:x1,y:my1,w:rx1 - x1,h:mh,values:box.values,open:false})
            }
            if (rx2 < x2)
            {
                parts.push({x:rx2,y:my1,w:x2 - rx2,h:mh,values:box.values,open:box.open})
            }
        }
        return parts
    }

    sue["rangesCutFromAreasInLines"] = function (ranges, areas, lines)
    {
        var area, box, next, part, parts, result, rng

        result = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            box = this.boxForAreaAndLines(area,lines)
            if (!(box != null))
            {
                result.push(area)
                continue
            }
            parts = [box]
            var list1 = _k_.list(ranges)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                rng = list1[_b_]
                next = []
                var list2 = _k_.list(parts)
                for (var _c_ = 0; _c_ < list2.length; _c_++)
                {
                    part = list2[_c_]
                    next = next.concat(this.boxMinusRange(part,rng))
                }
                parts = next
                if (_k_.empty(parts))
                {
                    break
                }
            }
            var list3 = _k_.list(parts)
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                part = list3[_d_]
                result.push(this.areaWithBoxGeometry(area,part))
            }
        }
        return result
    }

    sue["areaWithBoxGeometry"] = function (area, box)
    {
        var cols

        cols = (box.open ? -1 : box.w)
        return {x:box.x,y:box.y,value:[area.value[0],cols,box.h].concat(box.values)}
    }

    sue["areasWithoutLineScales"] = function (areas, indices)
    {
        var area, keep

        keep = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (_k_.in(area.y,indices) && area.value[0] === sue.LINE_SCALE)
            {
                continue
            }
            keep.push(area)
        }
        return keep
    }

    sue["areasForColors"] = function (colors)
    {
        var areas, span, _469_31_, _472_31_

        areas = []
        if (!(colors != null))
        {
            return areas
        }
        var list = _k_.list((((_469_31_=colors.fg) != null ? _469_31_ : [])))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            areas.push({x:span[0],y:span[1],value:[FG_COLOR,(span[2] - span[0]),1,span[3]]})
        }
        var list1 = _k_.list((((_472_31_=colors.bg) != null ? _472_31_ : [])))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            span = list1[_b_]
            areas.push({x:span[0],y:span[1],value:[BG_COLOR,(span[2] - span[0]),1,span[3]]})
        }
        return areas
    }

    sue["areasWithRun"] = function (areas, y, x1, x2, scale)
    {
        var close, open

        open = {x:x1,y:y,value:[sue.SCALE,-1,1,scale]}
        close = {x:x2,y:y,value:[sue.CLOSE,-1,1,sue.SCALE]}
        return areas.concat([open,close])
    }

    sue["areasWithRunScale"] = function (areas, y, x1, scale)
    {
        var area, out

        out = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.y === y && area.x === x1 && area.value[0] === sue.SCALE)
            {
                out.push({x:area.x,y:area.y,value:[sue.SCALE,-1,1,scale]})
            }
            else
            {
                out.push(area)
            }
        }
        return out
    }

    sue["areasWithoutRun"] = function (areas, y, x1, x2)
    {
        var area, data, out

        out = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.y === y && area.x === x1 && area.value[0] === sue.SCALE)
            {
                continue
            }
            if (area.y === y && area.x === x2 && area.value[0] === sue.CLOSE)
            {
                data = sue.dataOf(area.value)
                if (_k_.empty(data) || data[0] === sue.SCALE)
                {
                    continue
                }
            }
            out.push(area)
        }
        return out
    }

    sue["areasWithSteppedRunsInLines"] = function (areas, pieces, delta, lines)
    {
        var piece, r, run, scale, x1, x2, y

        var list = _k_.list(pieces)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            piece = list[_a_]
            ;[x1,y,x2] = piece
            if (x1 >= x2)
            {
                continue
            }
            run = null
            var list1 = _k_.list(sue.runsForLine(areas,lines,y))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                r = list1[_b_]
                if (r[0] <= x1 && x2 <= r[1])
                {
                    run = r
                    break
                }
            }
            if ((run != null))
            {
                scale = _k_.clamp(1,7,(run[2] + delta))
                if (scale <= 1)
                {
                    areas = sue.areasWithoutRun(areas,y,run[0],run[1])
                }
                else
                {
                    areas = sue.areasWithRunScale(areas,y,run[0],scale)
                }
            }
            else if (delta > 0)
            {
                scale = _k_.clamp(1,7,(1 + delta))
                if (scale > 1)
                {
                    areas = sue.areasWithRun(areas,y,x1,x2,scale)
                }
            }
        }
        return areas
    }

    sue["areasWithSteppedLineScales"] = function (areas, indices, delta, lineHeight)
    {
        var i, keep, scales, y

        if (_k_.empty(indices))
        {
            return areas
        }
        scales = []
        var list = _k_.list(indices)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            y = list[_a_]
            scales.push(_k_.clamp(1,7,(lineHeight(y) + delta)))
        }
        keep = sue.areasWithoutLineScales(areas,indices)
        var list1 = _k_.list(indices)
        for (i = 0; i < list1.length; i++)
        {
            y = list1[i]
            if (scales[i] > 1)
            {
                keep.push({x:0,y:y,value:[sue.LINE_SCALE,-1,1,scales[i]]})
            }
        }
        return keep
    }

    sue["desue"] = function (text)
    {
        var areas, clean, line, lines, pending, seg, tags, visible, y

        lines = text.split('\n')
        clean = []
        areas = []
        for (y = 0; y < lines.length; y++)
        {
            line = []
            pending = ''
            var list = _k_.list(kseg(lines[y]))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                seg = list[_a_]
                ;[visible,tags] = splitTags(seg)
                if (!_k_.empty(visible))
                {
                    if (!_k_.empty(pending))
                    {
                        collect(pending,y,line.length,areas)
                    }
                    pending = ''
                    line.push(visible)
                }
                pending += tags
            }
            if (!_k_.empty(pending))
            {
                collect(pending,y,line.length,areas)
            }
            clean.push(line.join(''))
        }
        return {text:clean.join('\n'),sue:areas}
    }

    sue["ensue"] = function (text, sue)
    {
        var area, i, lines, mine, out, segs, x, y

        if (_k_.empty(sue))
        {
            return text
        }
        lines = text.split('\n')
        for (y = 0; y < lines.length; y++)
        {
            mine = []
            var list = _k_.list(sue)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                area = list[_a_]
                if (area.y === y)
                {
                    mine.push(area)
                }
            }
            if (_k_.empty(mine))
            {
                continue
            }
            mine.sort(function (a, b)
            {
                return a.x - b.x
            })
            segs = kseg(lines[y])
            out = ''
            i = 0
            for (x = 0; x <= segs.length; x++)
            {
                while (i < mine.length && mine[i].x <= x)
                {
                    out += this.sueEncode(mine[i].value)
                    i += 1
                }
                if (x < segs.length)
                {
                    out += segs[x]
                }
            }
            while (i < mine.length)
            {
                out += this.sueEncode(mine[i].value)
                i += 1
            }
            lines[y] = out
        }
        return lines.join('\n')
    }

    return sue
})()

export default sue;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L3Rvb2wvc3VlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQU07O09BQ2IsaUJBQUE7OztBQStCTixxQkFBVyxNQUFLOzs7O0lBRVosUUFBQSxlQUFBLE9BQVE7SUFDUixPQUFBLGNBQUEsTUFBUTt3QkFFRSxNQUFNLEtBQUs7OztRQUFqQjthQUNrQixLQUFLLFNBQVM7O1lBQWhDLFFBQVE7OztXQUVaOztBQUVKLFdBQWM7QUFDZCxXQUFjO0FBQ2QsY0FBYztBQUNkLFFBQWM7QUFDZCxhQUFjO0FBQ2QsUUFBYztBQUNkLE9BQWM7QUFDZCxRQUFjO0FBQ2QsUUFBYzs7QUFFZCxtQkFBVTs7a0JBQVUsTUFBTSxJQUFPLFdBQVcsTUFBTSxLQUFLOztBQUV2RCxNQUFRO0FBQ1IsUUFBUTtBQUNSLFFBQVE7QUFDUixLQUFRO0FBQ1IsS0FBUTtBQUNSLE1BQVE7QUFDUixNQUFROztBQUVSLGtCQUFROzs7O0lBQ0osS0FBSyxHQUFHLFlBQVk7V0FDcEIsTUFBTSxNQUFPLE1BQU07OztBQUV2QixrQkFBUTs7V0FBTSxPQUFPLGNBQWMsTUFBTSxHQUFHLFlBQVk7OztBQUV4RCxvQkFBVTs7V0FBTSxPQUFPLGNBQWMsR0FBRyxZQUFZLEtBQUs7OztBQUV6RCxtQkFBUzs7OztJQUNMLE1BQU07d0JBQ0ksTUFBTSxLQUFLOzs7UUFBakI7UUFDQSxPQUFPLFFBQVE7O1dBQ25COzs7QUFFSix1QkFBYTs7OztJQUNULE1BQU07d0JBQ0ksTUFBTSxLQUFLOzs7UUFBakI7UUFDQSxPQUFPLE1BQU07O1dBQ2pCOzs7QUFFSixpQkFBTzs7OztJQUNILElBQUksRUFBRSxTQUFTO1dBQ1QsRUFBRSxTQUFTOztRQUNiLElBQUksTUFBTTs7V0FDZDs7O0FBRUosbUJBQVM7Ozs7SUFDTCxNQUFNO1NBQ0YsSUFBSyxPQUFJLEtBQUs7O1FBQ2QsSUFBSSxLQUFLLFdBQVc7WUFDakIsSUFBSSxRQUFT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
//# sourceURL=../../../../kode/ked/edit/tool/sue.kode
