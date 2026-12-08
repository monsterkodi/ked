var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isArr: function (o) {return Array.isArray(o)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var sue

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import colorspans from "./colorspans.js"


sue = (function ()
{
    function sue ()
    {}

    sue["FG_COLOR"] = 31
    sue["BG_COLOR"] = 32
    sue["FG_BG_COLOR"] = 33
    sue["STYLE"] = 34
    sue["LINE_SCALE"] = 40
    sue["SCALE"] = 41
    sue["WRAP"] = 42
    sue["IMAGE"] = 50
    sue["LINK"] = 60
    sue["CLOSE"] = 99
    sue["TAG"] = 0xE0000
    sue["MAGIC"] = 0x21
    sue["DIGIT"] = 0x30
    sue["LO"] = 0xE0021
    sue["HI"] = 0xE007E
    sue["LEN"] = 4
    sue["MAX"] = 9999
    sue["addFlags"] = function (have, add)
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

    sue["isMark"] = function (value)
    {
        return _k_.in(value[0],[this.LINE_SCALE,this.SCALE,this.WRAP,this.CLOSE,this.IMAGE])
    }

    sue["isTag"] = function (ch)
    {
        var cp

        cp = ch.codePointAt(0)
        return this.LO <= cp && cp <= this.HI
    }

    sue["tagOf"] = function (ch)
    {
        return String.fromCodePoint(this.TAG + ch.codePointAt(0))
    }

    sue["plainOf"] = function (ch)
    {
        return String.fromCodePoint(ch.codePointAt(0) - this.TAG)
    }

    sue["textOf"] = function (symbols)
    {
        var ch, out

        out = ''
        var list = _k_.list(Array.from(symbols))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            out += this.plainOf(ch)
        }
        return out
    }

    sue["fromString"] = function (text)
    {
        var ch, out

        out = ''
        var list = _k_.list(Array.from(text))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            out += this.tagOf(ch)
        }
        return out
    }

    sue["hex4"] = function (n)
    {
        var s

        s = n.toString(16)
        while (s.length < 4)
        {
            s = '0' + s
        }
        return s
    }

    sue["escape"] = function (body)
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
                out += '\\u' + this.hex4(c)
            }
        }
        return out
    }

    sue["digits"] = function (n)
    {
        var k, out

        n = _k_.clamp(0,this.MAX,n)
        out = ''
        for (k = 0; k < this.LEN; k++)
        {
            out = String.fromCharCode(this.DIGIT + n % 10) + out
            n = Math.floor(n / 10)
        }
        return out
    }

    sue["payloadTotal"] = function (arr, i)
    {
        var d, k, n

        if (i + 1 + this.LEN > arr.length)
        {
            return 0
        }
        if (arr[i].codePointAt(0) - this.TAG !== this.MAGIC)
        {
            return 0
        }
        n = 0
        for (k = 1; k <= this.LEN; k++)
        {
            d = arr[i + k].codePointAt(0) - this.TAG - this.DIGIT
            if (d < 0 || d > 9)
            {
                return 0
            }
            n = n * 10 + d
        }
        return 1 + this.LEN + n
    }

    sue["splitTags"] = function (seg)
    {
        var cps, i

        cps = Array.from(seg)
        i = cps.length
        while (i > 0 && this.isTag(cps[i - 1]))
        {
            i -= 1
        }
        return [cps.slice(0, typeof i === 'number' ? i : -1).join(''),cps.slice(i, typeof cps.length === 'number' ? cps.length : -1).join('')]
    }

    sue["collect"] = function (pending, y, x, areas)
    {
        var arr, body, i, total, value

        arr = Array.from(pending)
        i = 0
        while (i < arr.length)
        {
            total = this.payloadTotal(arr,i)
            if (total === 0)
            {
                i += 1
                continue
            }
            if (i + total > arr.length)
            {
                break
            }
            body = this.textOf(arr.slice(i + 1 + this.LEN, i + total))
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

    sue["insertionIndex"] = function (oldLine, newLine)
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
            if (area.value[0] !== this.STYLE)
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
            flags = this.addFlags(flags,f)
            if ((u != null))
            {
                ul = u
            }
        }
        return [flags,ul]
    }

    sue["linkTarget"] = function (text)
    {
        text = (text != null ? typeof text.trim === "function" ? text.trim() : undefined : undefined)
        if (_k_.empty((text)) || /\s/.test(text))
        {
            return
        }
        if (/^([a-z][\w+.-]*:\/\/|mailto:)\S+$/i.test(text))
        {
            return text
        }
        if (/^(~|\.\.?)?\/\S*$/.test(text))
        {
            return text
        }
        if (/^[^:]+\/[^:\/]+\.\w+(:\d+){0,2}$/.test(text))
        {
            return text
        }
        if (/^[^:\/]+\.\w+:\d+(:\d+)?$/.test(text))
        {
            return text
        }
    }

    sue["rangesWithLink"] = function (ranges, areas, lines, target)
    {
        var add, area, keep, links, rng, w

        links = []
        keep = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            area.value[0] === this.LINK ? links.push(area) : keep.push(area)
        }
        links = this.rangesCutFromAreasInLines(ranges,links,lines)
        add = []
        var list1 = _k_.list(ranges)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            rng = list1[_b_]
            w = rng[2] - rng[0]
            if (w > 0)
            {
                add.push({x:rng[0],y:rng[1],value:[this.LINK,w,1,target]})
            }
        }
        return keep.concat(links).concat(add)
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
            if (area.value[0] === this.STYLE)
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
            add.push({x:rng[0],y:rng[1],value:[this.STYLE,w,h].concat(values)})
        }
        next = keep.concat(styles)
        return next.concat(add)
    }

    sue["runsForLine"] = function (areas, lines, y)
    {
        var area, code, data, mark, marks, open, runs, scale, width, _275_26_, _285_38_, _289_48_, _294_48_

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
            if (code !== this.SCALE && code !== this.CLOSE)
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
        width = (((_275_26_=lines[y]) != null ? _275_26_ : [])).length
        runs = []
        open = null
        var list1 = _k_.list(marks)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            mark = list1[_b_]
            if (mark.value[0] === this.SCALE)
            {
                if (!(open != null))
                {
                    open = mark
                }
                continue
            }
            data = this.dataOf(((_285_38_=mark.value) != null ? _285_38_ : []))
            if (!_k_.empty(data[0]) && data[0] !== this.SCALE)
            {
                continue
            }
            if (!(open != null))
            {
                continue
            }
            scale = _k_.clamp(1,7,parseInt(((_289_48_=open.value[3]) != null ? _289_48_ : 2)))
            if (mark.x > open.x && scale > 1)
            {
                runs.push([open.x,mark.x,scale])
            }
            open = null
        }
        if ((open != null))
        {
            scale = _k_.clamp(1,7,parseInt(((_294_48_=open.value[3]) != null ? _294_48_ : 2)))
            if (width > open.x && scale > 1)
            {
                runs.push([open.x,width,scale])
            }
        }
        return runs
    }

    sue["cellPositionsForLine"] = function (lines, y, runs, hide, pads)
    {
        var cell, cells, cw, gi, hi, line, pad, ri, scale, _301_25_

        line = ((_301_25_=lines[y]) != null ? _301_25_ : [])
        cells = [0]
        cell = 0
        scale = 1
        ri = 0
        hi = 0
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
            if ((hide != null ? hide[hi] : undefined) === gi)
            {
                cw = 0
                hi += 1
            }
            else if (pad = (pads != null ? pads[gi] : undefined))
            {
                cw += pad[0] + pad[1]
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
            if (this.isTag(ch))
            {
                out += this.plainOf(ch)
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

        body = this.escape(JSON.stringify(value))
        return this.fromString('!' + this.digits(body.length) + body)
    }

    sue["sueDecode"] = function (symbols)
    {
        var arr, total

        arr = Array.from(symbols)
        if (_k_.empty(arr))
        {
            return
        }
        total = this.payloadTotal(arr,0)
        if (total === 0 || total !== arr.length)
        {
            return
        }
        try
        {
            return JSON.parse(this.textOf(arr.slice(1 + this.LEN, typeof total === 'number' ? total : -1)))
        }
        catch (err)
        {
            return
        }
    }

    sue["adjust"] = function (areas, oldLines, newLines)
    {
        var area, blocks, map, ny, result, _368_78_, _368_96_

        if (_k_.empty(areas))
        {
            return areas
        }
        map = colorspans.lineMap(oldLines,newLines)
        blocks = this.changedBlocks(map,newLines.length)
        result = []
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            ny = map[area.y]
            if ((ny != null) && ny >= 0)
            {
                result = result.concat(this.adjustInLine(area,ny,((_368_78_=oldLines[area.y]) != null ? _368_78_ : []),((_368_96_=newLines[ny]) != null ? _368_96_ : [])))
            }
            else if ((blocks[area.y] != null))
            {
                result = result.concat(this.adjustInBlock(area,blocks[area.y],oldLines,newLines))
            }
        }
        return result
    }

    sue["adjustInLine"] = function (area, ny, oldLine, newLine)
    {
        var adj, value, x

        x = area.x
        value = area.value
        if (!(_k_.eql(oldLine, newLine)))
        {
            if (value[0] === this.SCALE && this.insertionIndex(oldLine,newLine) === area.x)
            {
                return [{x:x,y:ny,value:value}]
            }
            if (this.spansLine(value))
            {
                adj = colorspans.adjustSegment([area.x,area.y,area.x + value[1],area],oldLine,newLine)
                if (!(adj != null) || adj[2] <= adj[0])
                {
                    return []
                }
                x = adj[0]
                value = this.withWidth(value,adj[2] - adj[0])
            }
            else
            {
                adj = colorspans.adjustSegment([area.x,area.y,area.x + 1,area],oldLine,newLine)
                if (!(adj != null))
                {
                    return []
                }
                x = adj[0]
            }
        }
        return [{x:x,y:ny,value:value}]
    }

    sue["changedBlocks"] = function (map, newLen)
    {
        var block, blocks, i, o1, y

        blocks = []
        y = 0
        while (y < map.length)
        {
            if (map[y] >= 0)
            {
                y += 1
                continue
            }
            o1 = y
            while (y < map.length && map[y] < 0)
            {
                y += 1
            }
            block = {o1:o1,o2:y,n1:(o1 > 0 ? map[o1 - 1] + 1 : 0),n2:(y < map.length ? map[y] : newLen)}
            for (i = o1; i < y; i++)
            {
                blocks[i] = block
            }
        }
        return blocks
    }

    sue["adjustInBlock"] = function (area, block, oldLines, newLines)
    {
        var a, adj, value, x, y, _420_18_, _421_18_

        block.old = ((_420_18_=block.old) != null ? _420_18_ : this.flatLines(oldLines,block.o1,block.o2))
        block.new = ((_421_18_=block.new) != null ? _421_18_ : this.flatLines(newLines,block.n1,block.n2))
        value = area.value
        a = block.old.starts[area.y - block.o1] + area.x
        if (this.spansLine(value))
        {
            adj = colorspans.adjustSegment([a,0,a + value[1],area],block.old.flat,block.new.flat)
            if (!(adj != null))
            {
                return []
            }
            return this.piecesInFlat(block.new,adj[0],adj[2]).map((function (p)
            {
                return {x:p[0],y:block.n1 + p[1],value:this.withWidth(value,p[2] - p[0])}
            }).bind(this))
        }
        if (_k_.empty(block.new.starts))
        {
            return []
        }
        adj = colorspans.adjustSegment([a,0,a + 1,area],block.old.flat,block.new.flat)
        if (!(adj != null))
        {
            return []
        }
        ;[x,y] = this.posInFlat(block.new,adj[0])
        if (value[0] === this.LINE_SCALE && x !== 0)
        {
            return []
        }
        return [{x:x,y:block.n1 + y,value:value}]
    }

    sue["flatLines"] = function (lines, y1, y2)
    {
        var flat, g, starts, y, _450_31_

        flat = []
        starts = []
        for (y = y1; y < y2; y++)
        {
            if (y > y1)
            {
                flat.push('\n')
            }
            starts.push(flat.length)
            var list = _k_.list((((_450_31_=lines[y]) != null ? _450_31_ : [])))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                g = list[_a_]
                flat.push(g)
            }
        }
        return {flat:flat,starts:starts}
    }

    sue["posInFlat"] = function (fl, idx)
    {
        var y

        y = fl.starts.length - 1
        while (y > 0 && fl.starts[y] > idx)
        {
            y -= 1
        }
        return [idx - fl.starts[y],y]
    }

    sue["piecesInFlat"] = function (fl, a, b)
    {
        var end, pieces, start, x1, x2, y

        pieces = []
        var list = _k_.list(fl.starts)
        for (y = 0; y < list.length; y++)
        {
            start = list[y]
            end = fl.flat.length
            if ((fl.starts[y + 1] != null))
            {
                end = fl.starts[y + 1] - 1
            }
            x1 = _k_.max(a,start)
            x2 = _k_.min(b,end)
            if (x2 > x1)
            {
                pieces.push([x1 - start,y,x2 - start])
            }
        }
        return pieces
    }

    sue["withWidth"] = function (value, w)
    {
        return [value[0],w].concat(value.slice(2))
    }

    sue["spansLine"] = function (value)
    {
        var _475_95_

        return !this.isMark(value) && _k_.isNum(value[1]) && value[1] > 0 && (((_475_95_=value[2]) != null ? _475_95_ : 1)) === 1
    }

    sue["boxForAreaAndLines"] = function (area, lines)
    {
        var cols, h, line, open, value, w, _487_24_, _490_33_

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
        if (this.isMark(value))
        {
            return
        }
        cols = value[1]
        h = ((_487_24_=value[2]) != null ? _487_24_ : 1)
        if (cols < 0)
        {
            line = ((_490_33_=lines[area.y]) != null ? _490_33_ : [])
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
        var areas, span, _577_31_, _580_31_

        areas = []
        if (!(colors != null))
        {
            return areas
        }
        var list = _k_.list((((_577_31_=colors.fg) != null ? _577_31_ : [])))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            areas.push({x:span[0],y:span[1],value:[this.FG_COLOR(span[2] - span[0]),1,span[3]]})
        }
        var list1 = _k_.list((((_580_31_=colors.bg) != null ? _580_31_ : [])))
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

    sue["areasWithLineBases"] = function (areas, bases)
    {
        var base, byLine, y

        byLine = {}
        var list = _k_.list(bases)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            y = list[_a_][0]
            base = list[_a_][1]
            byLine[y] = base
        }
        return areas.map(function (area)
        {
            if (area.value[0] === sue.LINE_SCALE && (byLine[area.y] != null))
            {
                return {x:area.x,y:area.y,value:area.value.slice(0,4).concat([byLine[area.y]])}
            }
            else
            {
                return area
            }
        })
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
                ;[visible,tags] = this.splitTags(seg)
                if (!_k_.empty(visible))
                {
                    if (!_k_.empty(pending))
                    {
                        this.collect(pending,y,line.length,areas)
                    }
                    pending = ''
                    line.push(visible)
                }
                pending += tags
            }
            if (!_k_.empty(pending))
            {
                this.collect(pending,y,line.length,areas)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L3Rvb2wvc3VlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQU07O09BQ2IsaUJBQUE7OztBQUVMLE9BQUQ7Ozs7O0lBRUksS0FBQyxhQUFhO0lBQ2QsS0FBQyxhQUFhO0lBQ2QsS0FBQyxnQkFBYTtJQUNkLEtBQUMsVUFBYTtJQUNkLEtBQUMsZUFBYTtJQUNkLEtBQUMsVUFBYTtJQUNkLEtBQUMsU0FBYTtJQUNkLEtBQUMsVUFBYTtJQUNkLEtBQUMsU0FBYTtJQUNkLEtBQUMsVUFBYTtJQXdCZCxLQUFDLFFBQU87SUFDUixLQUFDLFVBQU87SUFDUixLQUFDLFVBQU87SUFDUixLQUFDLE9BQU87SUFDUixLQUFDLE9BQU87SUFDUixLQUFDLFFBQU87SUFDUixLQUFDLFFBQU87SUFFUixLQUFDLHVCQUFVLE1BQUs7Ozs7UUFFWixRQUFBLGVBQUEsT0FBUTtRQUNSLE9BQUEsY0FBQSxNQUFROzRCQUVFLE1BQU0sS0FBSzs7O1lBQWpCO2lCQUNrQixLQUFLLFNBQVM7O2dCQUFoQyxRQUFROzs7ZUFFWjs7O0lBRUosS0FBQyxxQkFBUTs7c0JBQVMsTUFBTSxJQUFPLEtBQUMsV0FBVyxLQUFDLE1BQU0sS0FBQyxLQUFLLEtBQUMsTUFBTSxLQUFDOzs7SUFFaEUsS0FBQyxvQkFBTzs7OztRQUNKLEtBQUssR0FBRyxZQUFZO2VBQ3BCLEtBQUMsTUFBTSxNQUFPLE1BQU0sS0FBQzs7O0lBRXpCLEtBQUMsb0JBQU87O2VBQU0sT0FBTyxjQUFjLEtBQUMsTUFBTSxHQUFHLFlBQVk7OztJQUV6RCxLQUFDLHNCQUFTOztlQUFNLE9BQU8sY0FBYyxHQUFHLFlBQVksS0FBSyxLQUFDOzs7SUFFMUQsS0FBQyxxQkFBUTs7OztRQUNMLE1BQU07NEJBQ0ksTUFBTSxLQUFLOzs7WUFBakI7WUFDQSxPQUFPLEtBQUMsUUFBUTs7ZUFDcEI7OztJQUVKLEtBQUMseUJBQVk7Ozs7UUFDVCxNQUFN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
